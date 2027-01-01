-- Online orders for the fixed-price listings (src/content/fixed-prices.ts), paid through Stripe Checkout.
-- status: pending (sent to the payment page) -> paid. Amounts are in US cents.
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  ref TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  paid_at TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  slug TEXT NOT NULL,
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  version TEXT NOT NULL,
  condition TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_cents INTEGER NOT NULL,
  total_cents INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  vin TEXT,
  ship_to TEXT,
  stripe_session TEXT UNIQUE
);
CREATE INDEX orders_created ON orders (created_at DESC);
