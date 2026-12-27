import type { AppInfo } from "@/lib/config";

function PlayIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
      <path d="M4 2.5v19l17-9.5z" fill="currentColor" />
    </svg>
  );
}
function AppleIcon() {
  // Ícono genérico de teléfono (no usamos el logotipo de Apple).
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
      <rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="18" r="1.2" fill="currentColor" />
    </svg>
  );
}

function WebIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3z" />
    </svg>
  );
}

const KINDS = {
  play: { name: "Google Play", url: "playUrl", Icon: PlayIcon },
  apple: { name: "App Store", url: "appStoreUrl", Icon: AppleIcon },
  web: { name: "Página web", url: "webUrl", Icon: WebIcon },
} as const;

export type StoreKind = keyof typeof KINDS;

/** Un botón (Google Play, App Store o la página web): enlace si la variable de entorno existe; si no, «Próximamente». */
export function StoreLink({ app, kind, className = "" }: { app: AppInfo; kind: StoreKind; className?: string }) {
  const { name, url, Icon } = KINDS[kind];
  const cls = className ? ` ${className}` : "";
  return app[url] ? (
    <a className={`store${cls}`} href={app[url]} target="_blank" rel="noopener noreferrer" style={{ background: "#161412" }}>
      <Icon />
      <span>
        <small>Disponible en</small>
        {name}
      </span>
    </a>
  ) : (
    <span className={`store store--soon${cls}`} aria-disabled="true">
      <Icon />
      <span>
        <small>{kind === "web" ? "Próximamente" : "Próximamente en"}</small>
        {name}
      </span>
    </span>
  );
}

/** Botones de tienda y página web. */
export function StoreButtons({ app }: { app: AppInfo }) {
  return (
    <div className="stores">
      <StoreLink app={app} kind="play" />
      <StoreLink app={app} kind="apple" />
      <StoreLink app={app} kind="web" />
    </div>
  );
}
