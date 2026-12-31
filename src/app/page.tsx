import Link from "next/link";
import { APPS, type AppId } from "@/lib/config";
import { Ojo, PALETTES, rolePalette } from "@/components/Ojo";
import { StoreButtons } from "@/components/StoreButtons";
import { Wordmark } from "@/components/Wordmark";

// Directo a crear la cuenta en la app web; sin enlace activo, a la tienda.
const signup = (id: AppId) => APPS.find((a) => a.id === id)?.webUrl || "/store?os=web";

const STEPS = [
  { n: "1", title: "Elige", text: "Explora negocios locales: comida, tiendas, servicios y mandados." },
  { n: "2", title: "Pide", text: "Personaliza tu pedido y elige envío a domicilio o recoger en el negocio." },
  { n: "3", title: "Recibe", text: "Sigue tu pedido y recíbelo en tu puerta. El pago es en efectivo." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Ojo className="ojo hero__big" size={520} colors={PALETTES.calido} sticks rotate={18} />
        <Ojo className="ojo hero__d1" size={120} colors={PALETTES.magenta} sticks rotate={-14} />
        <Ojo className="ojo hero__d2" size={52} colors={PALETTES.frio} rotate={24} />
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
            <a className="btn" href={signup("business")}>
              Registra tu negocio
            </a>
            <a className="btn btn--ghost" href={signup("driver")}>
              Quiero repartir
            </a>
          </div>
        </div>
      </section>

      <section className="wrap section section--rel">
        <Ojo className="ojo steps__o" size={64} colors={PALETTES.frio} rotate={-18} />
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
            <Ojo className={`ojo app__big ${i % 2 ? "app__big--r" : "app__big--l"}`} size={420} colors={rolePalette(app.color)} sticks rotate={i % 2 ? -20 : 16} />
            <Ojo className={`ojo app__small ${i % 2 ? "app__small--l" : "app__small--r"}`} size={56} colors={PALETTES.calido} rotate={i % 2 ? 22 : -15} />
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
                <div className="ver" role="radiogroup" aria-label={`Ver ${app.name} en`}>
                  {(["celular", "tablet"] as const).map((v) => (
                    <label key={v}>
                      <input type="radio" name={`ver-${app.id}`} value={v} defaultChecked={v === "celular"} />
                      <span>{v === "celular" ? "Celular" : "Tablet"}</span>
                    </label>
                  ))}
                </div>
                <div className="shots shots--cel">
                  {[1, 2].map((n) => (
                    <img
                      key={n}
                      src={`/screens/${app.id}-${n}.webp`}
                      alt={`${app.name} en celular, pantalla ${n}`}
                      width={270}
                      height={587}
                      loading="lazy"
                      className={n === 2 ? "shot shot--b" : "shot"}
                    />
                  ))}
                </div>
                <div className="shots shots--tab">
                  {[1, 2].map((n) => (
                    <img key={n} src={`/screens/${app.id}-tablet-${n}.webp`} alt={`${app.name} en tablet, pantalla ${n}`} width={1100} height={619} loading="lazy" className="shot-tab" />
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="wrap section section--narrow section--rel">
        <Ojo className="ojo end__big" size={300} colors={PALETTES.magenta} sticks rotate={-16} />
        <Ojo className="ojo end__small" size={46} colors={PALETTES.calido} rotate={28} />
        <h2>¿Dudas?</h2>
        <p className="lead">Escríbenos. Y si quieres borrar tu cuenta, también puedes hacerlo desde la web, aunque ya no tengas la app.</p>
        <div className="hero__cta">
          <Link className="btn" href="/contacto">
            Contáctanos
          </Link>
          <Link className="btn btn--ghost" href="/eliminar-cuenta">
            Eliminar mi cuenta
          </Link>
        </div>
      </section>
    </>
  );
}
