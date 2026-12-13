import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { notifyContact } from "@/lib/email";
import { clientIp, limited } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (limited("contacto", clientIp(req), 3)) return NextResponse.json({ error: "Demasiados mensajes. Intenta más tarde." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }
  // Campo trampa para bots: si viene lleno, fingimos éxito sin enviar nada.
  if (typeof (body as Record<string, unknown>)?.website === "string" && (body as Record<string, string>).website !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = validateContact(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: "El servicio no está disponible. Escribe a support@mannlex21.dev." }, { status: 503 });
  const sent = await notifyContact(parsed);
  if (!sent) return NextResponse.json({ error: "No pudimos enviar tu mensaje. Escribe a support@mannlex21.dev." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
