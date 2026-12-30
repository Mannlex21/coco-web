import type { Metadata } from "next";
import { Menus } from "@/components/Guia";
import { GuiaTabs } from "@/components/GuiaTabs";

export const metadata: Metadata = { title: "Arma tu menú", description: "Secciones, opciones y ejemplos de catálogo para cada tipo de negocio." };

export default function Page() {
  return (
    <section className="wrap guia" style={{ ["--role" as string]: "#FF6B4A" }}>
      <GuiaTabs actual="Menú" />
      <h1>¿Cómo armo mi menú?</h1>
      <p className="lead">Elige tu tipo de negocio. Los precios son solo de ejemplo.</p>
      <Menus />
      <p className="guia__tip">
        Inventario, variantes, mayoreo y encargos se activan al editar un producto, en «Agregar propiedades» (botón +). Los grupos de modificadores se crean en Catálogo → «Grupo de modificadores».
      </p>
    </section>
  );
}
