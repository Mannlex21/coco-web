export const CONTACT_TOPICS = [
  { value: "pedido", label: "Un pedido" },
  { value: "cuenta", label: "Mi cuenta o acceso" },
  { value: "negocio", label: "Quiero registrar mi negocio" },
  { value: "repartidor", label: "Quiero ser repartidor" },
  { value: "otro", label: "Otro tema" },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]["value"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MAX_NAME = 100;
export const MAX_MESSAGE = 2000;

export function validateContact(body: unknown):
  | { ok: true; name: string; email: string; topic: string; message: string }
  | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");
  const name = str("name");
  const email = str("email").toLowerCase();
  const topicValue = str("topic");
  const message = str("message");
  if (!name || name.length > MAX_NAME) return { ok: false, error: "Escribe tu nombre." };
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return { ok: false, error: "Escribe un correo válido." };
  const topic = CONTACT_TOPICS.find((t) => t.value === topicValue);
  if (!topic) return { ok: false, error: "Elige un tema." };
  if (message.length < 10) return { ok: false, error: "Cuéntanos un poco más (mínimo 10 caracteres)." };
  if (message.length > MAX_MESSAGE) return { ok: false, error: `El mensaje no puede pasar de ${MAX_MESSAGE} caracteres.` };
  return { ok: true, name, email, topic: topic.label, message };
}
