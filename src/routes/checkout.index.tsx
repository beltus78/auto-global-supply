import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { Field, FormError, Honeypot } from "@/components/site/Field";
import { ProductImage } from "@/components/site/ProductCard";
import { fixedPrice } from "@/content/fixed-prices";
import { productQuery } from "@/lib/catalog.functions";
import { CHECKOUT_ENABLED, MAX_QTY } from "@/lib/checkout-config";
import { startCheckout } from "@/lib/checkout.functions";
import { pageHead } from "@/lib/seo";
import { track } from "@/lib/track";

export const Route = createFileRoute("/checkout/")({
  staticData: { sitemap: false },
  validateSearch: z.object({ part: z.string().max(160).catch("") }),
  loaderDeps: ({ search }) => ({ part: search.part }),
  loader: async ({ context, deps }) => {
    if (!CHECKOUT_ENABLED || !fixedPrice(deps.part)) throw notFound();
    if (!(await context.queryClient.ensureQueryData(productQuery(deps.part)))) throw notFound();
  },
  head: () => pageHead({ title: "Checkout | Auto Global Supply", description: "Order a fixed-price part and pay securely by card. Free shipping to every US state.", path: "/checkout", noindex: true }),
  component: CheckoutPage,
});

const usd = (n: number) => `$${n.toFixed(2)}`;

function CheckoutPage() {
  const { part } = Route.useSearch();
  const { data } = useSuspenseQuery(productQuery(part));
  const fp = fixedPrice(part);
  const [form, setForm] = useState({ name: "", email: "", phone: "", vin: "", quantity: "1", hp: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  if (!data || !fp) return null;
  const p = data.product;
  const qty = Number(form.quantity);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await startCheckout({ data: { ...form, slug: part, quantity: qty } });
      if (res.ok) {
        track("begin_checkout", { currency: "USD", value: fp!.usd * qty, items: [{ item_id: p.sku, item_name: p.name, price: fp!.usd, quantity: qty }] });
        window.location.assign(res.url);
        return;
      }
      setError(res.error);
    } catch {
      setError("We could not open the payment page. You have not been charged. Check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <>
      <PageHeader crumbs={[{ name: "Checkout" }]} eyebrow="Secure checkout" title="Checkout" intro="Check your part, enter your details, then pay by card on a secure Stripe page." />
      <div className="wrap grid gap-8 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-12">
        <form onSubmit={onSubmit} className="panel relative h-fit border-t-4 border-t-signal p-5 sm:p-7">
          <h2 className="text-2xl">Your details</h2>
          <p className="mt-1 text-[13.5px] text-muted">No account needed. You enter your shipping address and card on the next page.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="c-name" required><input id="c-name" className="field" required value={form.name} onChange={set("name")} autoComplete="name" /></Field>
            <Field label="Email" htmlFor="c-email" required><input id="c-email" type="email" className="field" required value={form.email} onChange={set("email")} autoComplete="email" /></Field>
            <Field label="Phone (optional)" htmlFor="c-phone"><input id="c-phone" type="tel" className="field" value={form.phone} onChange={set("phone")} autoComplete="tel" /></Field>
            <Field label="Quantity" htmlFor="c-qty"><select id="c-qty" className="field" value={form.quantity} onChange={set("quantity")}>{Array.from({ length: MAX_QTY }, (_, i) => <option key={i + 1}>{i + 1}</option>)}</select></Field>
            <Field label="VIN (recommended)" htmlFor="c-vin" className="sm:col-span-2" hint="17 characters. We use it to check the fit before we ship."><input id="c-vin" className="field mono uppercase" maxLength={20} value={form.vin} onChange={set("vin")} /></Field>
          </div>
          <Honeypot value={form.hp} onChange={(v) => setForm((f) => ({ ...f, hp: v }))} />
          <div className="mt-4"><FormError message={error} /></div>
          <button type="submit" disabled={busy} className="btn btn-signal btn-lg mt-5 w-full sm:w-auto">{busy ? "Opening payment page…" : `Continue to payment (${usd(fp.usd * qty)})`}</button>
          <p className="mt-3 text-[12.5px] text-muted">By ordering you accept our <Link to="/terms" className="underline">terms</Link>. See also <Link to="/returns" className="underline">returns</Link> and <Link to="/shipping" className="underline">shipping</Link>.</p>
        </form>
        <aside className="panel h-fit p-5 sm:p-6">
          <h2 className="text-2xl">Your order</h2>
          <ProductImage p={p} className="mt-4 aspect-[4/3] w-full border border-line" />
          <Link to="/part/$slug" params={{ slug: p.slug }} className="mt-4 block font-semibold hover:underline">{p.name}</Link>
          <p className="mono mt-0.5 text-[11px] uppercase tracking-[0.06em] text-muted">SKU {p.sku}</p>
          <p className="mt-2 text-[14px]">{fp.version}. {fp.condition === "used" ? "Used original part" : "New aftermarket part"}.</p>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-[14px]">
            <div className="flex justify-between"><dt>{usd(fp.usd)} × {qty}</dt><dd>{usd(fp.usd * qty)}</dd></div>
            <div className="flex justify-between"><dt>US shipping, 1 to 3 business days</dt><dd>Free</dd></div>
            <div className="flex justify-between border-t border-line pt-2 text-lg font-bold"><dt>Total (USD)</dt><dd>{usd(fp.usd * qty)}</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
