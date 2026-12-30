import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Guía", description: "Instructivos para negocios y repartidores de Coco." };

export default function GuiaPage() {
  return (
    <section className="wrap guia">
      <h1>¿Cómo te ayudamos?</h1>
      <p className="lead">Elige y sigue los pasos a tu ritmo.</p>
      <div className="guia__dos">
        <Link className="guia__card guia__elige" style={{ ["--role" as string]: "#FF6B4A" }} href="/guia/negocios">
          <h2>Soy negocio</h2>
          <p>Registra tu negocio, arma tu menú y recibe pedidos.</p>
        </Link>
        <Link className="guia__card guia__elige" style={{ ["--role" as string]: "#3B82F6" }} href="/guia/repartidores">
          <h2>Soy repartidor</h2>
          <p>Date de alta, conéctate y haz tu primera entrega.</p>
        </Link>
      </div>
    </section>
  );
}
