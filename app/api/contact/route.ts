import { NextResponse } from "next/server";

type Body = { name?: string; email?: string; subject?: string; message?: string };

export async function POST(req: Request) {
  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const ok = b.name && b.name.length >= 2 && b.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) && b.subject && b.message && b.message.length >= 10;
  if (!ok) return NextResponse.json({ error: "Invalid input" }, { status: 422 });

  // TODO: connect a delivery service here (Resend, Nodemailer, a database, a webhook...).
  // Optional webhook: set CONTACT_WEBHOOK_URL in .env.local to forward submissions.
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
    if (!r.ok) return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  } else {
    console.log("Contact submission:", b);
  }
  return NextResponse.json({ ok: true });
}
