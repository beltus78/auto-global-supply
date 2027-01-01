import { getEnv } from "./env.server";

// Minimal Stripe client: Checkout Sessions only, plain fetch, no SDK. Card details never touch this site.
const VERSION = "2026-12-16.endive";

type Address = { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null };
export type StripeSession = {
  id: string;
  url: string | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  client_reference_id: string | null;
  collected_information?: { shipping_details?: { name?: string | null; address?: Address | null } | null } | null;
};

async function call(path: string, init: { method: "GET" | "POST"; form?: Record<string, string>; idempotencyKey?: string }): Promise<StripeSession> {
  const env = getEnv();
  if (!env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  const res = await fetch(`${env.STRIPE_API_BASE || "https://api.stripe.com"}/v1/checkout/sessions${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Stripe-Version": VERSION,
      ...(init.form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
      ...(init.idempotencyKey ? { "Idempotency-Key": init.idempotencyKey } : {}),
    },
    ...(init.form ? { body: new URLSearchParams(init.form).toString() } : {}),
  });
  if (!res.ok) throw new Error(`Stripe ${init.method} failed: ${res.status} ${(await res.text()).slice(0, 400)}`);
  return (await res.json()) as StripeSession;
}

export function createSession(o: { orderId: string; ref: string; name: string; description: string; unitCents: number; quantity: number; email: string; successUrl: string; cancelUrl: string }) {
  return call("", {
    method: "POST",
    idempotencyKey: o.orderId,
    form: {
      mode: "payment",
      "payment_method_types[0]": "card",
      // Buyers always pay the USD price shown on the listing.
      "adaptive_pricing[enabled]": "false",
      "line_items[0][quantity]": String(o.quantity),
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(o.unitCents),
      "line_items[0][price_data][product_data][name]": o.name,
      "line_items[0][price_data][product_data][description]": o.description,
      "shipping_address_collection[allowed_countries][0]": "US",
      "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
      "shipping_options[0][shipping_rate_data][display_name]": "Free US shipping, 1 to 3 business days",
      "shipping_options[0][shipping_rate_data][fixed_amount][amount]": "0",
      "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "usd",
      customer_email: o.email,
      client_reference_id: o.orderId,
      "metadata[ref]": o.ref,
      "payment_intent_data[description]": `Order ${o.ref}`,
      success_url: o.successUrl,
      cancel_url: o.cancelUrl,
    },
  });
}

export const getSession = (id: string) => call(`/${encodeURIComponent(id)}`, { method: "GET" });

/** Checks the Stripe-Signature header (HMAC-SHA256 of "timestamp.body", 5 minute tolerance). */
export async function verifyWebhook(body: string, header: string | null, secret: string, now = Math.floor(Date.now() / 1000)): Promise<boolean> {
  const parts = (header ?? "").split(",").map((p) => p.trim().split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v ?? "");
  if (!t || !/^\d+$/.test(t) || Math.abs(now - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  for (const sig of sigs) {
    if (!/^[0-9a-f]{64}$/.test(sig)) continue;
    const bytes = new Uint8Array(sig.match(/../g)!.map((h) => parseInt(h, 16)));
    if (await crypto.subtle.verify("HMAC", key, bytes, new TextEncoder().encode(`${t}.${body}`))) return true;
  }
  return false;
}
