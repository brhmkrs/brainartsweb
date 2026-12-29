import { NextRequest, NextResponse } from "next/server";

// Needs RESEND_API_KEY. Until brainarts.com.tr is verified in Resend, mail leaves from its shared address
// and reaches only the address the Resend account was opened with. After verification set DEMO_FROM.
const TO = process.env.DEMO_TO ?? "brainfo@brainarts.com.tr";
const FROM = process.env.DEMO_FROM ?? "BrainArts <onboarding@resend.dev>";
const LIMITS = { name: 120, email: 200, company: 160, message: 3000 } as const;

export async function POST(request: NextRequest) {
  let raw: Record<string, unknown>;
  try { raw = await request.json(); } catch { return NextResponse.json({ error: "bad_json" }, { status: 400 }); }
  if (!raw || typeof raw !== "object") return NextResponse.json({ error: "bad_json" }, { status: 400 });

  const v = {} as Record<keyof typeof LIMITS, string>;
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    const x = raw[k] ?? "";
    if (typeof x !== "string" || x.length > LIMITS[k]) return NextResponse.json({ error: "invalid", field: k }, { status: 400 });
    v[k] = x.trim();
  }
  // single-line fields go into mail headers
  if (!v.name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v.email) || /[\r\n]/.test(v.name + v.company)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (raw.website) return NextResponse.json({ error: "rejected" }, { status: 400 }); // hidden field, only bots fill it

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("demo-request: RESEND_API_KEY is not set, nothing was sent");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM, to: [TO], reply_to: v.email,
        subject: `Demo talebi: ${v.company || v.name}`,
        text: `Ad soyad: ${v.name}\nE-posta: ${v.email}\nŞirket: ${v.company || "-"}\n\n${v.message || "(mesaj yok)"}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) {
      console.error("demo-request: mail service answered", r.status);
      return NextResponse.json({ error: "send_failed", upstream: r.status }, { status: 502 });
    }
  } catch {
    console.error("demo-request: mail service unreachable");
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
