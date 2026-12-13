import { NextResponse } from "next/server";
import { validateDeletion } from "@/lib/deletion";
import { notifyDeletionRequest } from "@/lib/email";
import { clientIp, limited } from "@/lib/rateLimit";

export async function POST(req: Request) {
  if (limited("eliminar", clientIp(req))) return NextResponse.json({ error: "Demasiados intentos. Intenta más tarde." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }
  // Campo trampa para bots: si viene lleno, fingimos éxito sin guardar.
  if (typeof (body as Record<string, unknown>)?.website === "string" && (body as Record<string, string>).website !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = validateDeletion(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: "El servicio no está disponible. Escribe a support@mannlex21.dev." }, { status: 503 });

  const res = await fetch(`${url}/rest/v1/account_deletion_requests`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ email: parsed.email, app: parsed.app, reason: parsed.reason }),
    cache: "no-store",
  });
  // 409 = ya hay una solicitud pendiente de ese correo y app: se trata como éxito (no revelamos nada).
  if (!res.ok && res.status !== 409) {
    return NextResponse.json({ error: "No pudimos registrar la solicitud. Escribe a support@mannlex21.dev." }, { status: 502 });
  }
  // Solo una solicitud nueva (201) dispara correos; un duplicado (409) no, para que no sirva para enviar correos repetidos.
  if (res.status !== 409) await notifyDeletionRequest(parsed);
  return NextResponse.json({ ok: true });
}
