import { env as workerEnv } from "cloudflare:workers";

export type AppEnv = {
  DB: D1Database;
  MEDIA: R2Bucket;
  SITE_URL?: string;
  MAIL_FROM?: string;
  SALES_EMAIL?: string;
  EMAIL?: SendEmail;
  RESEND_API_KEY?: string;
  ADMIN_KEY?: string;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  /** Local tests only: address of a stand-in for api.stripe.com. */
  STRIPE_API_BASE?: string;
};

/** Cloudflare bindings and secrets. Server-only. */
export const getEnv = () => workerEnv as unknown as AppEnv;
export const getDb = () => getEnv().DB;
