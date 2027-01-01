import { getDb } from "./env.server";
import { getSession } from "./stripe.server";

type OrderRow = { id: string; ref: string; status: string; sku: string; name: string; version: string; condition: string; quantity: number; total_cents: number; customer_name: string; email: string; phone: string | null; vin: string | null };
export type OrderSummary = { ref: string; paid: boolean; name: string; version: string; quantity: number; totalCents: number };

/**
 * Reads the payment state from Stripe and marks the order paid. Called by the webhook and by the
 * confirmation page, in either order: only the call that changes the row sends the emails.
 */
export async function settleOrder(sessionId: string): Promise<OrderSummary | null> {
  const session = await getSession(sessionId);
  const db = getDb();
  const order = await db.prepare("SELECT * FROM orders WHERE stripe_session = ?").bind(session.id).first<OrderRow>();
  if (!order || session.client_reference_id !== order.id) return null;
  const summary = (paid: boolean): OrderSummary => ({ ref: order.ref, paid, name: order.name, version: order.version, quantity: order.quantity, totalCents: order.total_cents });
  if (order.status !== "pending") return summary(true);
  if (session.payment_status !== "paid") return summary(false);
  if (session.amount_total !== order.total_cents || session.currency !== "usd") {
    console.error(`order ${order.ref}: paid amount ${session.amount_total} ${session.currency} does not match ${order.total_cents} usd`);
    return summary(false);
  }
  const ship = session.collected_information?.shipping_details;
  const a = ship?.address;
  const shipTo = [ship?.name, a?.line1, a?.line2, [a?.city, a?.state, a?.postal_code].filter(Boolean).join(", "), a?.country].filter(Boolean).join("\n") || null;
  const upd = await db.prepare("UPDATE orders SET status = 'paid', paid_at = datetime('now'), ship_to = ? WHERE id = ? AND status = 'pending'").bind(shipTo, order.id).run();
  if (upd.meta.changes !== 1) return summary(true);

  const { sendMail, mailHtml, salesInbox } = await import("./mail.server");
  const total = `$${(order.total_cents / 100).toFixed(2)} USD`;
  const items = [{ name: order.name, sku: order.sku, qty: order.quantity, note: `${order.version}. ${order.condition === "used" ? "Used original part" : "New aftermarket part"}` }];
  await Promise.allSettled([
    sendMail({
      to: salesInbox(),
      replyTo: order.email,
      subject: `PAID order ${order.ref}: ${order.name}`,
      html: mailHtml({ heading: `Paid order ${order.ref}`, intro: order.vin ? "Check the fit against the VIN before shipping." : "No VIN was given. Ask the buyer for it before shipping.", rows: [["Total paid", total], ["Name", order.customer_name], ["Email", order.email], ["Phone", order.phone], ["VIN", order.vin], ["Ship to", shipTo]], items }),
    }),
    sendMail({
      to: order.email,
      subject: `Order confirmed: ${order.ref}`,
      html: mailHtml({
        heading: "Your order is confirmed",
        intro: `Thank you, ${order.customer_name}. We received your payment for order ${order.ref}. ${order.vin ? "We check the fit against your VIN before we ship." : "Reply to this email with your VIN so we can check the fit before we ship."}`,
        rows: [["Total paid", total], ["Shipping", "Free, 1 to 3 business days after dispatch"], ["Ship to", shipTo]],
        items,
        outro: "You receive tracking details when the order leaves. Questions? Reply to this email with your order reference.",
      }),
    }),
  ]);
  return summary(true);
}
