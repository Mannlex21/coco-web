import { EMAIL_RE, MAX_EMAIL } from "@/lib/deletion";

export const VEHICLES = [
  { value: "motorcycle", label: "Motocicleta" },
  { value: "bicycle", label: "Bicicleta" },
  { value: "car", label: "Auto" },
  { value: "pickup", label: "Camioneta" },
  { value: "truck", label: "Camión" },
] as const;

export type SignupKind = "business" | "driver";

export interface Signup {
  kind: SignupKind;
  name: string;
  phone: string;
  city: string;
  postal_code: string | null;
  locality: string | null;
  email: string | null;
  business_name: string | null;
  offer: string | null;
  vehicle: string | null;
  comments: string | null;
}

export function validateSignup(body: unknown): { ok: true; data: Signup } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (k: string, max = 100) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const fail = (error: string) => ({ ok: false as const, error });

  const kind = b.kind;
  if (kind !== "business" && kind !== "driver") return fail("Elige si eres negocio o repartidor.");
  const business = kind === "business";
  const name = str("name");
  const phone = str("phone", 30).replace(/\D/g, "");
  const city = str("city");
  const postalCode = str("postalCode", 10);
  const email = str("email", MAX_EMAIL + 1).toLowerCase();
  const businessName = str("businessName");
  const vehicle = str("vehicle");

  if (business && !businessName) return fail("Escribe el nombre de tu negocio.");
  if (!name) return fail("Escribe tu nombre.");
  if (phone.length !== 10) return fail("Escribe tu teléfono a 10 dígitos.");
  if (postalCode && !/^\d{5}$/.test(postalCode)) return fail("El código postal son 5 dígitos.");
  if (!city) return fail("Escribe tu ciudad o municipio.");
  if (email && (email.length > MAX_EMAIL || !EMAIL_RE.test(email))) return fail("Escribe un correo válido o déjalo vacío.");
  if (!business && !VEHICLES.some((v) => v.value === vehicle)) return fail("Elige tu vehículo.");
  if (!business && b.adult !== true) return fail("Para repartir debes ser mayor de edad.");
  if (b.consent !== true) return fail("Acepta la política de privacidad para registrarte.");

  return {
    ok: true,
    data: {
      kind,
      name,
      phone,
      city,
      postal_code: postalCode || null,
      locality: str("locality") || null,
      email: email || null,
      business_name: business ? businessName : null,
      offer: business ? str("offer", 200) || null : null,
      vehicle: business ? null : vehicle,
      comments: str("comments", 500) || null,
    },
  };
}
