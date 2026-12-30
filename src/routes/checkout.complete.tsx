import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { Success } from "@/components/site/Field";
import { BUSINESS } from "@/lib/business";
import { CHECKOUT_ENABLED } from "@/lib/checkout-config";
import { confirmOrder } from "@/lib/checkout.functions";
import { pageHead } from "@/lib/seo";
import { track } from "@/lib/track";

export const Route = createFileRoute("/checkout/complete")({
  staticData: { sitemap: false },
  validateSearch: z.object({ session_id: z.string().max(220).catch("") }),
  beforeLoad: () => {
    if (!CHECKOUT_ENABLED) throw notFound();
  },
  head: () => pageHead({ title: "Order confirmation | Auto Global Supply", description: "Confirmation of your Auto Global Supply order.", path: "/checkout/complete", noindex: true }),
  component: CompletePage,
});

type Order = Awaited<ReturnType<typeof confirmOrder>>;

function CompletePage() {
  const { session_id } = Route.useSearch();
  const [order, setOrder] = useState<Order | "loading">("loading");
  useEffect(() => {
    let on = true;
    confirmOrder({ data: session_id })
      .then((o) => {
        if (!on) return;
        setOrder(o);
        if (o?.paid) track("purchase", { transaction_id: o.ref, currency: "USD", value: o.totalCents / 100 });
      })
      .catch(() => on && setOrder(null));
    return () => {
      on = false;
    };
  }, [session_id]);

  return (
    <>
      <PageHeader crumbs={[{ name: "Order confirmation" }]} eyebrow="Checkout" title="Order confirmation" />
      <div className="wrap py-8 lg:py-12">
        {order === "loading" ? (
          <p role="status" className="panel p-6">Checking your payment…</p>
        ) : order?.paid ? (
          <Success title="Thank you, your order is confirmed" reference={order.ref}>
            <p>{order.quantity} × {order.name} ({order.version})</p>
            <p>Total paid: ${(order.totalCents / 100).toFixed(2)} USD, shipping included.</p>
            <p>A confirmation is on its way to your email. We check the fit before we ship, and you receive tracking details when the order leaves.</p>
          </Success>
        ) : (
          <div role="alert" className="panel border-l-4 border-l-danger p-6">
            <h2 className="text-2xl">We could not confirm your payment yet</h2>
            <p className="mt-2 text-ink-2">Please do not pay twice. Reload this page in a minute, or contact us at <a className="underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or {BUSINESS.usPhone}{order ? ` with reference ${order.ref}` : ""}.</p>
          </div>
        )}
      </div>
    </>
  );
}
