import type { AppId } from "@/lib/config";

/** Dónde se quiere usar la app. El User-Agent solo distingue Android e iOS; «web» se elige a mano. */
export type StorePlatform = "android" | "apple" | "web";

export interface PlatformGuess {
  platform: StorePlatform;
  /** true si el User-Agent confirma teléfono/tablet de esa plataforma (no una computadora de escritorio). */
  detected: boolean;
}

/**
 * Detecta la tienda a partir del User-Agent (y sec-ch-ua-platform si el navegador lo manda).
 * Sirve en el servidor para que el primer render ya muestre la tienda correcta, sin parpadeo.
 */
export function platformFromUserAgent(ua: string | null | undefined, chPlatform?: string | null): PlatformGuess {
  const uaStr = ua ?? "";
  const ch = (chPlatform ?? "").replace(/"/g, "").toLowerCase();

  if (ch === "android" || /android/i.test(uaStr)) return { platform: "android", detected: true };
  if (ch === "ios" || /iphone|ipad|ipod/i.test(uaStr)) return { platform: "apple", detected: true };
  // iPadOS en modo «sitio de escritorio» se identifica como Macintosh; en cliente se confirma por maxTouchPoints.
  if (ch === "macos" || /macintosh|mac os x/i.test(uaStr)) return { platform: "apple", detected: false };
  return { platform: "android", detected: false };
}

/** Refina la detección en el navegador (sobre todo iPad que manda User-Agent de Mac). */
export function platformOnClient(): PlatformGuess {
  if (typeof navigator === "undefined") return { platform: "android", detected: false };
  const ua = navigator.userAgent || "";
  if (/iphone|ipad|ipod/i.test(ua)) return { platform: "apple", detected: true };
  if (/android/i.test(ua)) return { platform: "android", detected: true };
  if (/macintosh/i.test(ua) && typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1) {
    return { platform: "apple", detected: true };
  }
  return platformFromUserAgent(ua);
}

/** Permite forzar la pestaña con ?os=android, ?os=ios o ?os=web (útil en enlaces compartidos). */
export function parseOsParam(raw: string | undefined): StorePlatform | null {
  const v = (raw ?? "").trim().toLowerCase();
  if (v === "android" || v === "play" || v === "googleplay" || v === "google-play") return "android";
  if (v === "apple" || v === "ios" || v === "iphone" || v === "ipad" || v === "appstore" || v === "app-store") return "apple";
  if (v === "web") return "web";
  return null;
}

/** Permite destacar una app con ?app=business (o ?tipo=negocio) sin esconder las demás. */
export function parseAppParam(raw: string | undefined): AppId | null {
  const v = (raw ?? "").trim().toLowerCase();
  if (v === "client" || v === "cliente" || v === "clientes") return "client";
  if (v === "business" || v === "negocio" || v === "negocios") return "business";
  if (v === "driver" || v === "repartidor" || v === "repartidores") return "driver";
  return null;
}
