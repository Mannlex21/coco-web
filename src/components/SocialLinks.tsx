import { SOCIALS } from "@/lib/config";

const ICONS: Record<(typeof SOCIALS)[number]["id"], React.ReactNode> = {
  facebook: <path d="M14 8.5h3V4.6h-3c-2.6 0-4.3 1.7-4.3 4.4v2H7v3.8h2.7V21h4v-6.2h2.9l.5-3.8h-3.4V9.300c0-.5.3-.8.3-.8Z" fill="currentColor" stroke="none" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.2-4A8.5 8.500 0 1 1 8.300 19L4 20Z" />
      <path d="M9 8.500c-.3 3.300 3 6.700 6.500 6.500l.5-1.700-2.200-1-1 1c-1.300-.5-2.300-1.600-2.700-2.700l1-1-1-2.200L9 8.500Z" fill="currentColor" stroke="none" />
    </>
  ),
};

export function SocialLinks() {
  return (
    <ul className="social" aria-label="Redes sociales">
      {SOCIALS.map((s) => {
        const icon = (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[s.id]}
          </svg>
        );
        return (
          <li key={s.id}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                {icon}
              </a>
            ) : (
              <span className="social__soon" role="img" aria-label={`${s.label}: próximamente`} title={`${s.label}: próximamente`}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
