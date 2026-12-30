import Link from "next/link";

const TABS = [
  ["/guia/negocios", "Instructivo"],
  ["/guia/negocios/menu", "Menú"],
  ["/guia/negocios/fotos", "Fotos"],
] as const;

export function GuiaTabs({ actual }: { actual: (typeof TABS)[number][1] }) {
  return (
    <nav className="guia__tabs" aria-label="Guía para negocios">
      {TABS.map(([href, texto]) => (
        <Link key={href} href={href} aria-current={texto === actual ? "page" : undefined}>
          {texto}
        </Link>
      ))}
    </nav>
  );
}
