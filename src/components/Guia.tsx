"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { GIROS, pasosMenu, type Paso } from "@/content/guia";

export function Pasos({ pasos }: { pasos: Paso[] }) {
  const [i, setI] = useState(0);
  const [ancha, setAncha] = useState(false);
  const p = pasos[i];
  const web = ancha ? p.web : undefined;
  const img = `/guia/${web?.img ?? p.img}.webp`;
  const marca = web?.marca ?? p.marca;
  const inicio = useRef<HTMLParagraphElement>(null);
  // Con la captura en medio los botones quedan debajo: al cambiar de paso se regresa a su inicio.
  const ir = (n: number) => {
    setI(n);
    if (inicio.current && inicio.current.getBoundingClientRect().top < 0) inicio.current.scrollIntoView();
  };
  return (
    <>
      <div className="ver" role="radiogroup" aria-label="Ver pantallas de">
        {["Celular", "Tablet o web"].map((x, n) => (
          <label key={x}>
            <input type="radio" name="ver" checked={ancha === (n === 1)} onChange={() => setAncha(n === 1)} />
            <span>{x}</span>
          </label>
        ))}
      </div>
      <p ref={inicio} className="muted guia__cuenta" aria-live="polite">
        Paso {i + 1} de {pasos.length}
      </p>
      <progress className="guia__prog" value={i + 1} max={pasos.length} aria-label="Avance" />
      <div className={web ? "guia__card guia__paso guia__paso--web" : "guia__card guia__paso"}>
        <div className="guia__texto">
          <h2>{p.titulo}</h2>
          <p>{web?.texto ?? p.texto}</p>
          <p className="guia__tip">{p.consejo}</p>
        </div>
        <figure className="guia__vista">
          <div className={web ? "guia__pantalla" : "guia__tel"}>
            <img src={img} alt={`Pantalla de la app: ${p.titulo}`} />
            <span className="guia__marca" style={{ left: `${marca[0]}%`, top: `${marca[1]}%` }} aria-hidden="true" />
          </div>
          {ancha && (
            <figcaption className="muted">
              {web ? (
                <a href={img} target="_blank">
                  Ver la captura en grande
                </a>
              ) : (
                "Aún no hay captura de pantalla grande para este paso; esta es la del celular."
              )}
            </figcaption>
          )}
        </figure>
        <div className="guia__nav">
          <button type="button" className="btn btn--ghost" onClick={() => ir(i - 1)} disabled={i === 0}>
            Anterior
          </button>
          <button type="button" className="btn" onClick={() => ir(i === pasos.length - 1 ? 0 : i + 1)}>
            {i === pasos.length - 1 ? "Volver al inicio" : "Siguiente"}
          </button>
        </div>
        {p.enlace && (
          <p className="guia__enlace">
            <Link href={p.enlace.href}>{p.enlace.texto} →</Link>
          </p>
        )}
      </div>
    </>
  );
}

/** Lo que va entre «» es un botón o un campo de la app: se resalta. */
function Botones({ texto }: { texto: string }) {
  return texto.split(/(«[^»]*»)/).map((x, i) => (x.startsWith("«") ? <b key={i}>{x}</b> : x));
}

const CAPTURAS = [
  ["neg-seccion", "Secciones"],
  ["neg-agregar", "Sección: «Agregar»"],
  ["neg-producto", "Formulario del producto"],
  ["neg-propiedades", "Botón «+»: propiedades"],
  ["neg-grupos", "Grupos de modificadores"],
];

export function Menus() {
  const [g, setG] = useState(GIROS[0]);
  return (
    <>
      <label className="guia__giro">
        Tipo de negocio
        <select value={g.nombre} onChange={(e) => setG(GIROS.find((x) => x.nombre === e.target.value)!)}>
          {GIROS.map((x) => (
            <option key={x.nombre}>{x.nombre}</option>
          ))}
        </select>
      </label>
      <div aria-live="polite">
        <div className="guia__card">
          <h2>Secciones sugeridas</h2>
          <p className="guia__chips">
            {g.secciones.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
        </div>
        <div className="guia__card">
          <h2>Ejemplo completo: {g.producto}</h2>
          {g.servicio && <p>Antes: tu negocio debe tener «Doy servicios con cita» y su horario puesto.</p>}
          <ol className="guia__receta">
            {pasosMenu(g).map((x) => (
              <li key={x}>
                <Botones texto={x} />
              </li>
            ))}
          </ol>
        </div>
        <div className="guia__card">
          <h2>Consejos para tu giro</h2>
          <ul>
            {g.consejos.map((x) => (
              <li key={x}>
                <Botones texto={x} />
              </li>
            ))}
          </ul>
        </div>
        <div className="guia__card">
          <h2>Así se ven las pantallas</h2>
          <div className="guia__capturas">
            {CAPTURAS.map(([img, pie]) => (
              <figure key={img}>
                <img src={`/guia/${img}.webp`} alt={pie} loading="lazy" />
                <figcaption>{pie}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      {g.nota && <p className="guia__tip">{g.nota}</p>}
    </>
  );
}
