import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { orderById } from "@/content/orders";
import { whatsappUrl } from "@/lib/business";

// Unlisted customer order page with a payment button. See src/content/orders.ts.
export const Route = createFileRoute("/order/$id")({
  staticData: { sitemap: false },
  loader: ({ params }) => {
    const order = orderById(params.id);
    if (!order) throw notFound();
    return { order };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? "Your order | Auto Global Supply" : "Order not found" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OrderPage,
});

const usd = (n: number) => `USD ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function OrderPage() {
  const { order } = Route.useLoaderData();
  return (
    <>
      <PageHeader crumbs={[{ name: "Your order" }]} eyebrow="Order summary" title={`Order for ${order.customer}`} intro={order.vehicle} />
      <article className="wrap py-10 lg:py-14">
        <div className="max-w-3xl space-y-6">
          <div className="panel p-5 sm:p-6">
            <p className="label">Vehicle</p>
            <p className="font-semibold">{order.vehicle}</p>
          </div>
          <div className="panel p-5 sm:p-6">
            <p className="label">Items</p>
            <ul className="mt-2 space-y-4">
              {order.items.map((it) => (
                <li key={it.name}>
                  <p className="text-lg font-semibold">{it.name}</p>
                  {it.includes ? (
                    <ul className="mt-1 list-disc pl-5 text-[14px] text-ink-2">
                      {it.includes.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  ) : null}
                  {it.partSlug ? (
                    <Link to="/part/$slug" params={{ slug: it.partSlug }} className="mt-2 inline-block text-[13px] underline">View the part page</Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="label">Amount to pay</p>
              <p className="font-display text-3xl font-bold">{usd(order.amountUsd)}</p>
            </div>
            <p className="mt-3 text-[14px] text-ink-2"><span className="font-semibold text-ink">Shipping: </span>{order.shipping}</p>
            <a href={order.payUrl} target="_blank" rel="noopener noreferrer" className="btn btn-signal mt-5 w-full justify-center sm:w-auto">{order.payLabel} ({usd(order.amountUsd)})</a>
          </div>
          <div className="panel p-5 sm:p-6">
            <p className="label">After you pay</p>
            <p className="mt-1 text-[14px] text-ink-2">Send us your payment confirmation and your full shipping address on WhatsApp so we can prepare your order.</p>
            <a href={whatsappUrl(`Hello Auto Global Supply, I have paid for order ${order.id}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-4">Message us on WhatsApp</a>
          </div>
        </div>
      </article>
    </>
  );
}
