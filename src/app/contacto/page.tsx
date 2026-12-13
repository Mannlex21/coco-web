import { PageOjo } from "@/components/PageOjo";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contacto", description: "Escríbenos: dudas sobre pedidos, tu cuenta, o si quieres registrar tu negocio o ser repartidor en Coco." };

export default function Page() {
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>Contacto</h1>
      <p className="lead">¿Una duda, un problema con un pedido o quieres sumarte a Coco? Escríbenos.</p>

      <p>Te respondemos al correo que indiques. Si es sobre un pedido, incluye el negocio y la hora aproximada.</p>
      <ContactForm />
    </article>
  );
}
