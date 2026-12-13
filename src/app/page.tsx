import Link from "next/link";
import { APPS } from "@/lib/config";
import { Diamond } from "@/components/Motif";
import { StoreButtons } from "@/components/StoreButtons";
import { Wordmark } from "@/components/Wordmark";

const STEPS = [
  { n: "1", title: "Elige", text: "Explora negocios locales: comida, tiendas, servicios y mandados." },
  { n: "2", title: "Pide", text: "Personaliza tu pedido y elige envío a domicilio o recoger en el negocio." },
  { n: "3", title: "Recibe", text: "Sigue tu pedido y recíbelo en tu puerta. El pago es en efectivo." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Diamond className="hero__d1" size={96} />
        <Diamond className="hero__d2" size={44} colors={["#1F9D8F", "#FFFFFF", "#F26A1B"]} />
        <div className="wrap hero__in">
          <Wordmark width={260} title="Coco" />
          <h1>
            Pídelo,
            <br />
            lo llevamos.
          </h1>
          <p className="lead">
            Coco conecta a los negocios de tu localidad con quienes los visitan y con quienes reparten. Tres apps, una sola comunidad.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#apps">
              Conoce las apps
            </a>
            <Link className="btn btn--ghost" href="/privacidad">
              Política de privacidad
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Así de fácil</h2>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="apps" className="apps">
        {APPS.map((app, i) => (
          <article className="app" key={app.id} style={{ ["--role" as string]: app.color }}>
            <div className={`wrap app__in ${i % 2 ? "app__in--rev" : ""}`}>
              <div className="app__text">
                <p className="app__tag">{app.short}</p>
                <h2>{app.name}</h2>
                <p className="app__tagline">{app.tagline}</p>
                <p className="lead">{app.blurb}</p>
                <ul className="ticks">
                  {app.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <StoreButtons app={app} />
              </div>
              <div className="app__shots">
                {[1, 2].map((n) => (
                  <img
                    key={n}
                    src={`/screens/${app.id}-${n}.webp`}
                    alt={`Capturas de ${app.name}`}
                    width={270}
                    height={480}
                    loading="lazy"
                    className={n === 2 ? "shot shot--b" : "shot"}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="wrap section section--narrow">
        <h2>¿Dudas o quieres borrar tu cuenta?</h2>
        <p className="lead">Escríbenos o solicita la eliminación de tu cuenta desde la web, aunque ya no tengas la app.</p>
        <div className="hero__cta">
          <Link className="btn" href="/eliminar-cuenta">
            Eliminar mi cuenta
          </Link>
          <Link className="btn btn--ghost" href="/terminos">
            Términos y condiciones
          </Link>
        </div>
      </section>
    </>
  );
}
