import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fixedPrice } from "@/content/fixed-prices";
import { CHECKOUT_ENABLED, MAX_QTY } from "./checkout-config";
import type { OrderSummary } from "./orders.server";

const checkoutSchema = z.object({
  slug: z.string().trim().max(160),
  quantity: z.number().int().min(1).max(MAX_QTY),
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(160),
  phone: z.string().trim().max(40).optional(),
  vin: z.string().trim().toUpperCase().max(20).optional(),
  hp: z.string().max(0, "Rejected").optional(),
});

const FAILED = "We could not open the payment page. You have not been charged. Please try again or contact us on WhatsApp.";

/** Saves the order and returns the address of Stripe's payment page. The price always comes from the server. */
export const startCheckout = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => d)
  .handler(async ({ data }): Promise<{ ok: true; url: string } | { ok: false; error: string }> => {
    if (!CHECKOUT_ENABLED) return { ok: false, error: "Online checkout is not available." };
    const parsed = checkoutSchema.safeParse(data);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the form and try again." };
    const v = parsed.data;
    const fp = fixedPrice(v.slug);
    if (!fp) return { ok: false, error: "This part is sold on quotation. Please send us a request." };
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const { rateLimit, makeRef } = await import("./server-utils.server");
    const { getDb } = await import("./env.server");
    const { createSession } = await import("./stripe.server");
    const { siteUrl } = await import("./mail.server");
    try {
      if (!(await rateLimit(`checkout:${getRequestHeader("cf-connecting-ip") || "unknown"}`, 10))) return { ok: false, error: "Too many attempts from this connection. Please wait a few minutes or contact us on WhatsApp." };
      const db = getDb();
      const p = await db.prepare("SELECT sku, name FROM products WHERE slug = ?").bind(v.slug).first<{ sku: string; name: string }>();
      if (!p) return { ok: false, error: FAILED };
      const id = crypto.randomUUID();
      const ref = makeRef("O");
      const unit = Math.round(fp.usd * 100);
      await db
        .prepare("INSERT INTO orders (id,ref,slug,sku,name,version,condition,quantity,unit_cents,total_cents,customer_name,email,phone,vin) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, ref, v.slug, p.sku, p.name, fp.version, fp.condition, v.quantity, unit, unit * v.quantity, v.name, v.email, v.phone || null, v.vin || null)
        .run();
      const session = await createSession({
        orderId: id,
        ref,
        name: p.name,
        description: `${fp.version}. ${fp.condition === "used" ? "Used original part" : "New aftermarket part"}. SKU ${p.sku}`,
        unitCents: unit,
        quantity: v.quantity,
        email: v.email,
        successUrl: `${siteUrl()}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${siteUrl()}/checkout?part=${encodeURIComponent(v.slug)}`,
      });
      if (!session.url) throw new Error("Stripe returned no payment page address");
      await db.prepare("UPDATE orders SET stripe_session = ? WHERE id = ?").bind(session.id, id).run();
      return { ok: true, url: session.url };
    } catch (e) {
      console.error("checkout failed", e);
      return { ok: false, error: FAILED };
    }
  });

/** Used by the confirmation page. POST so the edge cache never stores it. */
export const confirmOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => d)
  .handler(async ({ data }): Promise<OrderSummary | null> => {
    const id = z.string().regex(/^cs_[A-Za-z0-9_]{8,200}$/).safeParse(data);
    if (!CHECKOUT_ENABLED || !id.success) return null;
    const { settleOrder } = await import("./orders.server");
    return settleOrder(id.data);
  });
