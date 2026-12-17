import { SITE } from "@/lib/config";
import { DELETION_APPS, type DeletionApp } from "@/lib/deletion";
import { renderEmail } from "@/emails/render";
import { VEHICLES, type Signup } from "@/lib/signup";

// Envío con Resend por REST (sin dependencia). Es «lo mejor posible»: si falla, la solicitud ya quedó guardada.
// Las plantillas viven en «templates emails» y se generan con `npm run emails`.
const FROM = process.env.EMAIL_FROM ?? `Coco <no-reply@email.mannlex21.dev>`;

async function send(payload: { to: string; subject: string; html: string; text: string; replyTo?: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [payload.to], subject: payload.subject, html: payload.html, text: payload.text, reply_to: payload.replyTo || undefined }),
    cache: "no-store",
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export async function notifyDeletionRequest(req: { email: string; app: DeletionApp; reason: string | null }) {
  const app = DELETION_APPS.find((a) => a.value === req.app)?.label ?? req.app;
  const vars = { email: req.email, app, reason: req.reason ?? "(sin motivo)", supportEmail: SITE.supportEmail, siteUrl: SITE.url };
  const notice = renderEmail("deletion-notice", vars);
  const ack = renderEmail("deletion-request", vars);
  const results = await Promise.allSettled([
    // Aviso para quien atiende las solicitudes
    send({
      to: SITE.supportEmail,
      replyTo: req.email,
      ...notice,
      text: `Nueva solicitud de eliminación de cuenta.\n\nCorreo: ${vars.email}\nApp: ${app}\nMotivo: ${vars.reason}\n\nResponde a este correo para confirmar que es el titular y luego elimina la cuenta. Las solicitudes están en Supabase (account_deletion_requests); al terminar, márcala como done.`,
    }),
    // Acuse para quien la pidió (sin repetir el motivo)
    send({
      to: req.email,
      replyTo: SITE.supportEmail,
      ...ack,
      text: `Recibimos tu solicitud\n\nPediste eliminar tu cuenta de ${app} asociada a ${vars.email}.\n\nQué sigue:\n1. Te escribiremos a este correo para confirmar que eres el titular de la cuenta.\n2. Cuando lo confirmes, eliminaremos tu cuenta y tus datos.\n3. Si tienes historial de pedidos, se conserva sin tus datos de contacto.\n\nSi no pediste esto, ignora este correo: tu cuenta no se elimina sin tu confirmación. También puedes escribirnos a ${SITE.supportEmail}.\n\nCoco`,
    }),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error("Correo no enviado", r.reason));
}

/** Mensaje del formulario de contacto → soporte (con reply-to del remitente). Devuelve si Resend lo aceptó. */
export async function notifyContact(c: { name: string; email: string; topic: string; message: string }): Promise<boolean> {
  const mail = renderEmail("contact-message", { name: c.name, email: c.email, topic: c.topic, message: c.message });
  try {
    return await send({
      to: SITE.supportEmail,
      replyTo: c.email,
      ...mail,
      text: `Mensaje de contacto\n\nNombre: ${c.name}\nCorreo: ${c.email}\nTema: ${c.topic}\n\n${c.message}`,
    });
  } catch (e) {
    console.error("Correo de contacto no enviado", e);
    return false;
  }
}

/** Aviso a soporte de un registro anticipado (reutiliza la plantilla de contacto). El registro ya quedó guardado. */
export async function notifySignup(s: Signup) {
  const business = s.kind === "business";
  const message = [
    business ? `Negocio: ${s.business_name}` : `Vehículo: ${VEHICLES.find((v) => v.value === s.vehicle)?.label}`,
    `Teléfono: ${s.phone}`,
    `Lugar: ${[s.locality, s.city, s.postal_code && `CP ${s.postal_code}`].filter(Boolean).join(", ")}`,
    s.offer && `Ofrece: ${s.offer}`,
    s.comments && `Comentarios: ${s.comments}`,
  ]
    .filter(Boolean)
    .join("\n");
  await notifyContact({ name: s.name, email: s.email ?? "", topic: business ? "Registro de negocio" : "Registro de repartidor", message });
}
