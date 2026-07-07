import { NextResponse } from "next/server";
import { z } from "zod";
import { saveInquiry } from "@/lib/db";
import { sendInquiryEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(30)
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  email: z
    .union([z.string().trim().email("Please enter a valid email"), z.literal("")])
    .optional(),
  plan: z.string().trim().max(60).optional(),
  message: z.string().trim().max(2000).optional(),
  // Honeypot — bots isko bhar denge, insaan nahi. Filled = silently drop
  // (validation pass hone do, phir handler me fake-success de dete hain).
  company: z.string().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Please check your details";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const { company, email, ...rest } = parsed.data;

  // Honeypot tripped — pretend success, do nothing.
  if (company) return NextResponse.json({ ok: true });

  const inquiry = { ...rest, email: email || undefined };

  // DB save aur email dono chalao; ek fail ho to doosra na ruke.
  const results = await Promise.allSettled([
    saveInquiry(inquiry),
    sendInquiryEmail(inquiry),
  ]);

  const allFailed = results.every((r) => r.status === "rejected");
  if (allFailed) {
    results.forEach((r) => {
      if (r.status === "rejected") console.error("[contact] handler failed:", r.reason);
    });
    return NextResponse.json(
      { error: "Could not send right now. Please call us or try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
