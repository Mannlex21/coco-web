import type { Metadata } from "next";
import { GuiaTabs } from "@/components/GuiaTabs";

export const metadata: Metadata = { title: "Fotos de tu negocio", description: "Medidas de portada, logo y productos, y consejos para que tus fotos vendan." };

const MEDIDAS = [
  ["Portada", "1280 × 720 (16:9)", 16 / 9, "Tu local o tu mejor producto, al centro: en algunas pantallas se recortan las orillas."],
  ["Logo", "1080 × 1080 (1:1)", 1, "Centrado y con aire alrededor. Que se lea en chiquito."],
  ["Producto", "1080 × 1080 (1:1)", 1, "Un producto por foto. Puedes subir hasta 4 fotos extra."],
] as const;

const CONSEJOS: [string, string[]][] = [
  ["Haz esto", ["Usa luz de día, cerca de una ventana.", "Pon un fondo liso y limpio.", "Toma los platillos a 45 grados; lo plano, desde arriba.", "Usa el mismo fondo y ángulo en todo tu catálogo.", "Limpia el lente antes de tomar la foto."]],
  ["Evita esto", ["Flash directo o fotos oscuras.", "Texto, precios o marcos encima de la foto.", "Fotos de internet o de otro negocio.", "Personas reconocibles sin su permiso."]],
  ["Para vender más", ["Ponle foto primero a lo que más vendes.", "Nombre corto y claro; los detalles van en la descripción.", "Usa la etiqueta «Más vendido» solo en lo que de verdad se vende.", "Muestra ofertas con «Precio anterior».", "Cambia la portada en temporadas y fechas especiales."]],
];

export default function Page() {
  return (
    <section className="wrap guia" style={{ ["--role" as string]: "#FF6B4A" }}>
      <GuiaTabs actual="Fotos" />
      <h1>Tus fotos venden</h1>
      <p className="lead">JPG, PNG o WebP, de 2 MB como máximo. Si la foto es muy grande, la app la reduce.</p>
      <div className="guia__tres">
        {MEDIDAS.map(([nombre, medida, razon, nota]) => (
          <div className="guia__card" key={nombre}>
            <h2>{nombre}</h2>
            <p>
              <b>{medida}</b>
            </p>
            <div className="guia__marco" style={{ aspectRatio: razon, width: razon > 1 ? "100%" : "60%" }} />
            <p>{nota}</p>
          </div>
        ))}
      </div>
      <div className="guia__tres">
        {CONSEJOS.map(([titulo, lista]) => (
          <div className="guia__card" key={titulo}>
            <h2>{titulo}</h2>
            <ul>
              {lista.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
