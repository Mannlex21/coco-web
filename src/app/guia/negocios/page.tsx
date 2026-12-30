import type { Metadata } from "next";
import { Pasos } from "@/components/Guia";
import { GuiaTabs } from "@/components/GuiaTabs";
import { PASOS_NEGOCIO } from "@/content/guia";

export const metadata: Metadata = { title: "Guía para negocios", description: "Cómo empezar a vender en Coco, paso a paso." };

export default function Page() {
  return (
    <section className="wrap guia" style={{ ["--role" as string]: "#FF6B4A" }}>
      <GuiaTabs actual="Instructivo" />
      <h1>Empieza a vender</h1>
      <Pasos pasos={PASOS_NEGOCIO} />
    </section>
  );
}
