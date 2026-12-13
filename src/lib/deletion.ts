export const DELETION_APPS = [
  { value: "client", label: "Coco (clientes)" },
  { value: "business", label: "Coco Negocios" },
  { value: "driver", label: "Coco Repartidor" },
] as const;

export type DeletionApp = (typeof DELETION_APPS)[number]["value"];

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MAX_EMAIL = 254;
export const MAX_REASON = 500;

export function validateDeletion(body: unknown):
  | { ok: true; email: string; app: DeletionApp; reason: string | null }
  | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  const app = typeof b.app === "string" ? b.app : "";
  const reason = typeof b.reason === "string" ? b.reason.trim() : "";
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) return { ok: false, error: "Escribe un correo válido." };
  if (!DELETION_APPS.some((a) => a.value === app)) return { ok: false, error: "Elige la app de tu cuenta." };
  if (reason.length > MAX_REASON) return { ok: false, error: `El motivo no puede pasar de ${MAX_REASON} caracteres.` };
  return { ok: true, email, app: app as DeletionApp, reason: reason || null };
}
