import type { Metadata } from "next";
import { Pasos } from "@/components/Guia";
import { PASOS_REPARTIDOR } from "@/content/guia";

export const metadata: Metadata = { title: "Guía para repartidores", description: "Cómo empezar a repartir con Coco, paso a paso." };

export default function Page() {
  return (
    <section className="wrap guia" style={{ ["--role" as string]: "#3B82F6" }}>
      <h1>Empieza a repartir</h1>
      <Pasos pasos={PASOS_REPARTIDOR} />
    </section>
  );
}
