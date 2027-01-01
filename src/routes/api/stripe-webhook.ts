import { createFileRoute } from "@tanstack/react-router";

/** Stripe calls this after a payment, so the order is confirmed even if the buyer closes the tab. Event: checkout.session.completed. */
export const Route = createFileRoute("/api/stripe-webhook")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { getEnv } = await import("@/lib/env.server");
        const { verifyWebhook } = await import("@/lib/stripe.server");
        const secret = getEnv().STRIPE_WEBHOOK_SECRET;
        const body = await request.text();
        if (!secret || !(await verifyWebhook(body, request.headers.get("stripe-signature"), secret))) return new Response("Bad signature", { status: 400 });
        try {
          const event = JSON.parse(body) as { type?: string; data?: { object?: { id?: string } } };
          const id = event.data?.object?.id;
          if (event.type === "checkout.session.completed" && id) {
            const { settleOrder } = await import("@/lib/orders.server");
            await settleOrder(id);
          }
          return new Response(null, { status: 204 });
        } catch (e) {
          // A 500 makes Stripe retry later.
          console.error("stripe webhook failed", e);
          return new Response("Retry", { status: 500 });
        }
      },
    },
  },
});
