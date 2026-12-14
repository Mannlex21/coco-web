import { PageOjo } from "@/components/PageOjo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Correo confirmado",
  description: "Tu correo quedó confirmado. Vuelve a la app de Coco e inicia sesión.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>¡Correo confirmado!</h1>
      <p className="lead">Tu cuenta de Coco ya está activa.</p>
      <p>Vuelve a la app e inicia sesión con tu correo y tu contraseña.</p>
      <p>Si algo no funciona, escríbenos desde <a href="/contacto">Contacto</a>.</p>
    </article>
  );
}
