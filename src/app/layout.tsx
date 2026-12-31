import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import { SITE } from "@/lib/config";
import { MotifBand } from "@/components/Motif";
import { SocialLinks } from "@/components/SocialLinks";
import { Wordmark } from "@/components/Wordmark";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Coco — Pídelo, lo llevamos", template: "%s · Coco" },
  description: "Coco conecta negocios locales con clientes y repartidores. Comida, tiendas, servicios y mandados a tu puerta.",
  openGraph: { title: "Coco — Pídelo, lo llevamos", description: "Comida, tiendas, servicios y mandados a tu puerta.", url: SITE.url, siteName: "Coco", locale: "es_MX", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={inter.className}>
      <body>
        <MotifBand />
        <header className="header">
          <div className="wrap header__in">
            <Link href="/" aria-label="Coco, inicio">
              <Wordmark width={110} />
            </Link>
            <nav className="nav" aria-label="Principal">
              <Link href="/#apps">Apps</Link>
              <Link href="/guia">Guía</Link>
              <Link href="/privacidad">Privacidad</Link>
              <Link href="/contacto">Contacto</Link>
              <Link href="/store?os=web" className="btn nav__cta">
                Regístrate
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <MotifBand flip />
          <div className="wrap footer__in">
            <div>
              <Wordmark width={96} />
              <p className="muted">Pídelo, lo llevamos.</p>
              <SocialLinks />
            </div>
            <nav className="footer__links" aria-label="Legal">
              <Link href="/store?os=web">Registra tu negocio o repartidor</Link>
              <Link href="/guia">Guía para negocios y repartidores</Link>
              <Link href="/contacto">Contacto</Link>
              <Link href="/privacidad">Política de privacidad</Link>
              <Link href="/terminos">Términos y condiciones</Link>
              <Link href="/copyright">Derechos de autor</Link>
              <Link href="/eliminar-cuenta">Eliminar mi cuenta</Link>
              <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
            </nav>
          </div>
          <p className="wrap muted small">© {new Date().getFullYear()} Coco. Hecho con cariño.</p>
        </footer>
      </body>
    </html>
  );
}
