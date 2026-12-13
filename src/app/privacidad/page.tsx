import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { DeletionForm } from "@/components/DeletionForm";
import { PRIVACY } from "@/content/legal";

export const metadata: Metadata = { title: "Política de privacidad", description: "Qué datos recopila Coco, para qué los usa y cómo puedes eliminarlos." };

export default function Page() {
  return (
    <LegalPage doc={PRIVACY}>
      <section id="eliminar-cuenta">
        <h2>11. Eliminar mi cuenta</h2>
        <p>
          Puedes eliminar tu cuenta de Coco (clientes), Coco Negocios o Coco Repartidor cuando quieras. Desde la app: <strong>Perfil → Mi Perfil → Eliminar cuenta</strong>, es inmediato.
        </p>
        <p>Si ya no tienes la app o no puedes entrar, llena este formulario. Te escribiremos al correo indicado para confirmar que eres el titular antes de eliminarla.</p>
        <DeletionForm />
      </section>
    </LegalPage>
  );
}
