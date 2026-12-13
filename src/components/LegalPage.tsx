import { PageOjo } from "@/components/PageOjo";
import type { ReactNode } from "react";
import type { LegalDoc } from "@/content/legal";
import { SITE } from "@/lib/config";

export function LegalPage({ doc, children }: { doc: LegalDoc; children?: ReactNode }) {
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>{doc.title}</h1>
      <p className="muted">Última actualización: {SITE.legalUpdated}</p>
      {doc.intro && <p className="lead">{doc.intro}</p>}
      {doc.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body.split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      ))}
      {children}
    </article>
  );
}
