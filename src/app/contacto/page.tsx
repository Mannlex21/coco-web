import { PageOjo } from "@/components/PageOjo";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Contacto", description: "Escríbenos: dudas sobre pedidos, tu cuenta, o si quieres registrar tu negocio o ser repartidor en Coco." };

export default function Page() {
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>Contacto</h1>
      <p className="lead">¿Una duda, un problema con un pedido o quieres sumarte a Coco? Escríbenos.</p>

      <div className="contact-cards">
        <a className="contact-card" href={`mailto:${SITE.supportEmail}`}>
          <strong>Correo</strong>
          <span>{SITE.supportEmail}</span>
        </a>
        <Link className="contact-card" href="/eliminar-cuenta">
          <strong>Eliminar mi cuenta</strong>
          <span>Solicítalo desde aquí</span>
        </Link>
        <Link className="contact-card" href="/privacidad">
          <strong>Privacidad</strong>
          <span>Qué datos usamos y por qué</span>
        </Link>
      </div>

      <h2>Envíanos un mensaje</h2>
      <p>Te respondemos al correo que indiques. Si es sobre un pedido, incluye el negocio y la hora aproximada.</p>
      <ContactForm />
    </article>
  );
}
