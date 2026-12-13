import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRIVACY } from "@/content/legal";

export const metadata: Metadata = { title: "Política de privacidad", description: "Qué datos recopila Coco, para qué los usa y cómo puedes eliminarlos." };

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
