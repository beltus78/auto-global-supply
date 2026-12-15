// Private order pages for individual customers (owner request). Each order lives at /order/<id>.
// These pages are unlisted: noindex, left out of the sitemap and navigation, and blocked in robots.txt.
// Use a random id so the URL can't be guessed. This repository is public: never add a customer's
// surname, phone, email, address or VIN here.
export type OrderItem = { name: string; includes?: string[]; partSlug?: string };
export type Order = {
  id: string;
  customer: string;
  vehicle: string;
  items: OrderItem[];
  amountUsd: number;
  shipping: string;
  payUrl: string;
  payLabel: string;
};

export const ORDERS: Order[] = [
  {
    id: "slk-r170-7877de9b",
    customer: "Ahmed",
    vehicle: "1998 Mercedes-Benz SLK200 (R170)",
    items: [
      {
        name: "Black interior trim set",
        includes: ["Dashboard panels", "Glove compartment trim", "Center console components", "Instrument cluster surround", "Upper center console trim"],
        partSlug: "mercedes-benz-slk-r170-interior-trim-set",
      },
    ],
    amountUsd: 380,
    shipping: "Not included in this amount. Shipping is arranged with you separately: we ship with our private shipping partner, or you can use your own freight forwarder.",
    payUrl: "https://airtm.me/new77oc7x3f",
    payLabel: "Pay with Airtm",
  },
];

export const orderById = (id: string) => ORDERS.find((o) => o.id === id);
