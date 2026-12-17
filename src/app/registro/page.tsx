import type { Metadata } from "next";
import { PageOjo } from "@/components/PageOjo";
import { SignupForm } from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Regístrate",
  description: "Registra tu negocio o regístrate como repartidor de Coco antes de la apertura.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>Súmate antes de abrir</h1>
      <p className="lead">Registra tu negocio o regístrate para repartir. Te contactamos para darte de alta. No cuesta nada ni te compromete.</p>
      <SignupForm initial={tipo === "repartidor" ? "driver" : "business"} />
      <h2>Lo que te conviene saber</h2>
      <ul>
        <li>No se cobra nada antes de la apertura.</li>
        <li>Negocios y repartidores tienen 3 meses sin comisión desde la apertura o desde que se aprueba su cuenta.</li>
      </ul>
    </article>
  );
}
