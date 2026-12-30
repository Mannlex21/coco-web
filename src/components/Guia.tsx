"use client";

import Link from "next/link";
import { useState } from "react";
import { GIROS, type Paso } from "@/content/guia";

export function Pasos({ pasos }: { pasos: Paso[] }) {
  const [i, setI] = useState(0);
  const p = pasos[i];
  return (
    <>
      <p className="muted" aria-live="polite">
        Paso {i + 1} de {pasos.length}
      </p>
      <progress className="guia__prog" value={i + 1} max={pasos.length} aria-label="Avance" />
      <div className="guia__card guia__paso">
        <div>
          <h2>{p.titulo}</h2>
          <p>{p.texto}</p>
          <p className="guia__tip">{p.consejo}</p>
          {p.enlace && (
            <p>
              <Link href={p.enlace.href}>{p.enlace.texto} →</Link>
            </p>
          )}
          <div className="guia__nav">
            <button type="button" className="btn btn--ghost" onClick={() => setI(i - 1)} disabled={i === 0}>
              Anterior
            </button>
            <button type="button" className="btn" onClick={() => setI(i === pasos.length - 1 ? 0 : i + 1)}>
              {i === pasos.length - 1 ? "Volver al inicio" : "Siguiente"}
            </button>
          </div>
        </div>
        <div className="guia__tel">
          <img src={`/guia/${p.img}.webp`} alt={`Pantalla de la app: ${p.titulo}`} />
          <span className="guia__marca" style={{ left: `${p.marca[0]}%`, top: `${p.marca[1]}%` }} aria-hidden="true" />
        </div>
      </div>
    </>
  );
}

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
      <div className="guia__dos" aria-live="polite">
        <div className="guia__card">
          <h2>Pasos</h2>
          <ol>
            {g.pasos.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <h3>Secciones sugeridas</h3>
          <p className="guia__chips">
            {g.secciones.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
        </div>
        <div className="guia__card">
          <h2>Ejemplo: {g.producto}</h2>
          <p>
            <b>{g.precio}</b>
          </p>
          {g.opciones.map(([titulo, regla, detalle]) => (
            <div className="guia__op" key={titulo}>
              <b>{titulo}</b> · {regla}
              <p>{detalle}</p>
            </div>
          ))}
        </div>
      </div>
      {g.nota && <p className="guia__tip">{g.nota}</p>}
    </>
  );
}
