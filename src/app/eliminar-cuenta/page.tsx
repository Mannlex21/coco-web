import { PageOjo } from "@/components/PageOjo";
import type { Metadata } from "next";
import { DeletionForm } from "@/components/DeletionForm";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Eliminar mi cuenta", description: "Cómo eliminar tu cuenta de Coco y qué pasa con tus datos." };

export default function Page() {
  return (
    <article className="wrap prose">
      <PageOjo />
      <h1>Eliminar mi cuenta</h1>
      <p className="lead">Puedes eliminar tu cuenta de Coco (clientes), Coco Negocios o Coco Repartidor cuando quieras.</p>

      <h2>Opción 1: desde la app</h2>
      <p>
        Entra a <strong>Perfil → Mi Perfil</strong> y elige <strong>Eliminar cuenta</strong>. Es inmediato.
      </p>

      <h2>Opción 2: desde esta página</h2>
      <p>Si ya no tienes la app o no puedes entrar, llena el formulario. Te escribiremos al correo indicado para confirmar que eres el titular antes de eliminarla.</p>
      <DeletionForm />

      <h2>Qué se elimina</h2>
      <ul>
        <li>Tu perfil: nombre, correo, teléfono, foto y direcciones.</li>
        <li>Si tienes un negocio: el negocio, su catálogo y las imágenes.</li>
        <li>Tu token de notificaciones.</li>
      </ul>
      <h2>Qué se conserva</h2>
      <p>
        Si tienes historial de pedidos o entregas, se conservan los pedidos <strong>sin tus datos de contacto</strong> (tu perfil se anonimiza), y lo que la ley nos obligue a guardar.
      </p>
      <p className="muted">
        ¿Dudas? Escribe a <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    </article>
  );
}
