import { SITE } from "@/lib/config";
import { DELETION_APPS, type DeletionApp } from "@/lib/deletion";

// Envío con Resend por REST (sin dependencia). Es «lo mejor posible»: si falla, la solicitud ya quedó guardada.
const FROM = process.env.EMAIL_FROM ?? `Coco <no-reply@email.mannlex21.dev>`;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function send(payload: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [payload.to], subject: payload.subject, html: payload.html, text: payload.text, reply_to: payload.replyTo }),
    cache: "no-store",
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
}

export async function notifyDeletionRequest(req: { email: string; app: DeletionApp; reason: string | null }) {
  const appLabel = DELETION_APPS.find((a) => a.value === req.app)?.label ?? req.app;
  const reason = req.reason ?? "(sin motivo)";
  const results = await Promise.allSettled([
    // Aviso para quien atiende las solicitudes
    send({
      to: SITE.supportEmail,
      replyTo: req.email,
      subject: `Solicitud de eliminación de cuenta · ${appLabel}`,
      text: `Nueva solicitud de eliminación de cuenta.\n\nCorreo: ${req.email}\nApp: ${appLabel}\nMotivo: ${reason}\n\nConfirma que es el titular respondiendo a este correo y luego elimina la cuenta. Las solicitudes están en Supabase (account_deletion_requests).`,
      html: `<p><strong>Nueva solicitud de eliminación de cuenta.</strong></p><p>Correo: ${esc(req.email)}<br>App: ${esc(appLabel)}<br>Motivo: ${esc(reason)}</p><p>Confirma que es el titular respondiendo a este correo y luego elimina la cuenta. Las solicitudes están en Supabase (<code>account_deletion_requests</code>).</p>`,
    }),
    // Acuse para quien la pidió (sin repetir el motivo)
    send({
      to: req.email,
      replyTo: SITE.supportEmail,
      subject: "Recibimos tu solicitud para eliminar tu cuenta de Coco",
      text: `Hola,\n\nRecibimos tu solicitud para eliminar tu cuenta de ${appLabel}. Para proteger tu cuenta, te escribiremos para confirmar que eres el titular antes de eliminarla.\n\nSi tú no hiciste esta solicitud, ignora este correo o escríbenos a ${SITE.supportEmail}.\n\nCoco`,
      html: `<p>Hola,</p><p>Recibimos tu solicitud para eliminar tu cuenta de <strong>${esc(appLabel)}</strong>. Para proteger tu cuenta, te escribiremos para confirmar que eres el titular antes de eliminarla.</p><p>Si tú no hiciste esta solicitud, ignora este correo o escríbenos a <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>.</p><p>Coco</p>`,
    }),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error("Correo no enviado", r.reason));
}
