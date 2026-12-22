"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AppId, AppInfo } from "@/lib/config";
import { platformOnClient, type StorePlatform } from "@/lib/platform";
import { StoreLink } from "@/components/StoreButtons";

function PhoneGlyph() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2.5" width="12" height="19" rx="2.8" />
      <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
      <path d="M4 2.5v19l17-9.5z" fill="currentColor" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.3 19L4 20Z" />
    </svg>
  );
}

interface Props {
  apps: AppInfo[];
  initialPlatform: StorePlatform;
  initialDetected: boolean;
  highlightApp: AppId | null;
  waBase: string;
  instagramUrl: string;
}

export function StorePicker({ apps, initialPlatform, initialDetected, highlightApp, waBase, instagramUrl }: Props) {
  const [platform, setPlatform] = useState<StorePlatform>(initialPlatform);
  const [detected, setDetected] = useState<boolean>(initialDetected);
  const manual = useRef(false);

  // Confirma en el dispositivo (por ejemplo iPad con User-Agent de Mac); no pisa una elección manual.
  useEffect(() => {
    if (manual.current) return;
    const guess = platformOnClient();
    setPlatform(guess.platform);
    setDetected(guess.detected);
  }, []);

  function choose(p: StorePlatform) {
    manual.current = true;
    setPlatform(p);
    setDetected(false);
  }

  const storeKind: "play" | "apple" = platform === "android" ? "play" : "apple";
  const storeName = platform === "android" ? "Google Play" : "App Store";
  const osLabel = platform === "android" ? "Android" : "iPhone o iPad";

  const ordered = highlightApp ? [...apps].sort((a, b) => (a.id === highlightApp ? -1 : b.id === highlightApp ? 1 : 0)) : apps;
  const isLive = (app: AppInfo) => Boolean(platform === "android" ? app.playUrl : app.appStoreUrl);
  const liveCount = ordered.filter(isLive).length;
  const allLive = liveCount === ordered.length;

  const helper = detected
    ? `Detectamos que estás en ${osLabel}: te mostramos ${storeName}.`
    : platform === "android"
      ? "Te mostramos los botones de Google Play (Android). Si usas iPhone o iPad, toca App Store."
      : "Te mostramos los botones de App Store (iPhone y iPad). Si usas Android, toca Google Play.";

  const waHref = (text: string) => `${waBase}?text=${encodeURIComponent(text)}`;

  return (
    <>
      <div className="os-panel" role="group" aria-label="Elige la tienda de tu teléfono">
        <div className="os-panel__head">
          <p className="os-panel__title">¿Qué teléfono usas?</p>
          <p className="os-panel__helper" aria-live="polite">
            {helper}
          </p>
        </div>
        <div className="os-tabs">
          <button type="button" className="os-tab" aria-pressed={platform === "android"} onClick={() => choose("android")}>
            <PlayGlyph />
            <span className="os-tab__text">
              <strong>Android</strong>
              <small>Google Play</small>
            </span>
          </button>
          <button type="button" className="os-tab" aria-pressed={platform === "apple"} onClick={() => choose("apple")}>
            <PhoneGlyph />
            <span className="os-tab__text">
              <strong>iPhone / iPad</strong>
              <small>App Store</small>
            </span>
          </button>
        </div>
      </div>

      {!allLive && (
        <div className="store-note" role="note">
          {liveCount === 0 ? (
            <p>
              <strong>Ya casi abrimos.</strong> Estamos en la revisión final con las tiendas para que la app se pueda descargar al público. Cuando {storeName} habilite la ficha, el botón te llevará directo a bajarla. Mientras tanto puedes dejar tu prerregistro o pedirnos que te avisemos por WhatsApp.
            </p>
          ) : (
            <p>
              Las apps con botón oscuro ya se pueden descargar en {storeName}. Las que dicen «Próximamente» están por habilitarse; escríbenos por WhatsApp y te avisamos apenas estén.
            </p>
          )}
        </div>
      )}

      <div className="storegrid">
        {ordered.map((app) => {
          const live = isLive(app);
          const hi = highlightApp === app.id;
          return (
            <article className={`storecard${hi ? " storecard--hi" : ""}`} key={app.id} style={{ ["--role" as string]: app.color }}>
              <div className="storecard__head">
                <img className="storecard__icon" src={`/icons/${app.id}.png`} alt={`Ícono de ${app.name}`} width={60} height={60} />
                <div>
                  <p className="storecard__short">
                    <span className="storecard__dot" aria-hidden="true" />
                    {app.short}
                  </p>
                  <h2>{app.name}</h2>
                </div>
              </div>
              <p className="storecard__tagline">{app.tagline}</p>
              <p className="storecard__blurb">{app.blurb}</p>

              <div className="storecard__actions">
                <div className="stores stores--one">
                  <StoreLink app={app} kind={storeKind} className="store--lg" />
                </div>

                {!live && (
                  <>
                    {app.id !== "client" ? (
                      <div className="storecard__alt">
                        <Link className="btn btn--ghost btn--sm" href={app.id === "driver" ? "/registro?tipo=repartidor" : "/registro"}>
                          Prerregistro
                        </Link>
                        <a
                          className="btn btn--ghost btn--sm"
                          href={waHref(`¡Hola! Quiero que me avisen cuando pueda descargar ${app.name} en ${storeName}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WaIcon />
                          WhatsApp
                        </a>
                      </div>
                    ) : (
                      <div className="storecard__alt">
                        <a
                          className="btn btn--ghost btn--sm"
                          href={waHref(`¡Hola! Quiero que me avisen cuando pueda descargar la app de Coco en ${storeName}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WaIcon />
                          WhatsApp
                        </a>
                        {instagramUrl && (
                          <a className="btn btn--ghost btn--sm" href={instagramUrl} target="_blank" rel="noopener noreferrer">
                            Instagram
                          </a>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
