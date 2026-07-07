import { neon } from "@neondatabase/serverless";

/**
 * Neon Postgres helper. Agar DATABASE_URL set nahi hai to yeh no-op ho jayega
 * (form phir bhi email bhej dega). Neon connect karte hi inquiries save hongi.
 */

export type Inquiry = {
  name: string;
  phone: string;
  email?: string;
  plan?: string;
  message?: string;
};

const url = process.env.DATABASE_URL;
const sql = url ? neon(url) : null;

export const dbEnabled = Boolean(sql);

let ready: Promise<void> | null = null;

/** Table ko lazily create karta hai (pehli inquiry pe). */
function ensureTable() {
  if (!sql) return Promise.resolve();
  if (!ready) {
    ready = sql`
      CREATE TABLE IF NOT EXISTS inquiries (
        id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name        TEXT NOT NULL,
        phone       TEXT NOT NULL,
        email       TEXT,
        plan        TEXT,
        message     TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `.then(() => undefined);
  }
  return ready;
}

export async function saveInquiry(data: Inquiry): Promise<void> {
  if (!sql) return;
  await ensureTable();
  await sql`
    INSERT INTO inquiries (name, phone, email, plan, message)
    VALUES (${data.name}, ${data.phone}, ${data.email ?? null},
            ${data.plan ?? null}, ${data.message ?? null})
  `;
}
