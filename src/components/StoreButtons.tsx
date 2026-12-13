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

/** Botones de tienda: con enlace si la variable de entorno existe; si no, «Próximamente». */
export function StoreButtons({ app }: { app: AppInfo }) {
  return (
    <div className="stores">
      {app.playUrl ? (
        <a className="store" href={app.playUrl} target="_blank" rel="noopener noreferrer" style={{ background: "#161412" }}>
          <PlayIcon />
          <span>
            <small>Disponible en</small>
            Google Play
          </span>
        </a>
      ) : (
        <span className="store store--soon" aria-disabled="true">
          <PlayIcon />
          <span>
            <small>Próximamente en</small>
            Google Play
          </span>
        </span>
      )}
      {app.appStoreUrl ? (
        <a className="store" href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" style={{ background: "#161412" }}>
          <AppleIcon />
          <span>
            <small>Disponible en</small>
            App Store
          </span>
        </a>
      ) : (
        <span className="store store--soon" aria-disabled="true">
          <AppleIcon />
          <span>
            <small>Próximamente en</small>
            App Store
          </span>
        </span>
      )}
    </div>
  );
}
