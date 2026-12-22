import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { COPYRIGHT } from "@/content/legal";

export const metadata: Metadata = { title: "Derechos de autor" };

export default function Page() {
  return <LegalPage doc={COPYRIGHT} />;
}
