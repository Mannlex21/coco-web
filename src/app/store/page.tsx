import type { Metadata } from "next";
import { headers } from "next/headers";
import { APPS, SITE, SOCIALS } from "@/lib/config";
import { parseAppParam, parseOsParam, platformFromUserAgent } from "@/lib/platform";
import { Ojo, PALETTES } from "@/components/Ojo";
import { StorePicker } from "@/components/StorePicker";

export const metadata: Metadata = {
  title: "Descarga la app",
  description: "Descarga Coco, Coco Negocios y Coco Repartidor desde Google Play en Android o desde el App Store en iOS, o úsalas en la página web.",
};

export default async function StorePage({ searchParams }: { searchParams: Promise<{ os?: string; app?: string; tipo?: string }> }) {
  const h = await headers();
  const sp = await searchParams;

  const guess = platformFromUserAgent(h.get("user-agent"), h.get("sec-ch-ua-platform"));
  const osParam = parseOsParam(sp.os);
  const initialPlatform = osParam ?? guess.platform;
  const initialDetected = osParam ? false : guess.detected;
  const highlightApp = parseAppParam(sp.app ?? sp.tipo);

  const waBase = SOCIALS.find((s) => s.id === "whatsapp")?.url || "https://wa.me/523231000781";
  const facebookUrl = SOCIALS.find((s) => s.id === "facebook")?.url || "";
  const instagramUrl = SOCIALS.find((s) => s.id === "instagram")?.url || "";
  const waHelp = `${waBase}?text=${encodeURIComponent(osParam === "web" ? "¡Hola! Necesito ayuda para registrarme en Coco." : "¡Hola! Necesito ayuda para descargar la app de Coco.")}`;

  return (
    <section className="storepage">
      <Ojo className="ojo storepage__ojo1" size={420} colors={PALETTES.calido} sticks rotate={16} />
      <Ojo className="ojo storepage__ojo2" size={54} colors={PALETTES.frio} rotate={-14} />
      <div className="wrap storepage__in">
        <h1>{osParam === "web" ? "Regístrate en Coco" : "Descarga Coco"}</h1>
        <p className="lead">
          {osParam === "web"
            ? "Abre tu app en el navegador, sin instalar nada, y toca «Regístrate». Todavía no hay ventas: deja todo listo y te avisamos. Negocios y repartidores tienen 3 meses sin comisión desde la apertura o desde que se aprueba su cuenta."
            : "Elige tu app y dónde quieres usarla: Google Play en Android, App Store en iOS o la página web."}
        </p>

        <StorePicker
          apps={APPS}
          initialPlatform={initialPlatform}
          initialDetected={initialDetected}
          forced={osParam !== null}
          highlightApp={highlightApp}
          waBase={waBase}
          facebookUrl={facebookUrl}
          instagramUrl={instagramUrl}
        />

        <div className="storehelp">
          <h2>{osParam === "web" ? "¿Te ayudamos a registrarte?" : "¿Te ayudamos a instalarla?"}</h2>
          <p className="lead">
            Escríbenos por WhatsApp al <strong>323 100 0781</strong> o a <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> y te ayudamos con gusto.
          </p>
          <div className="storehelp__cta">
            <a className="btn btn--sm" href={waHelp} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
