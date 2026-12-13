import { Ojo, PALETTES } from "@/components/Ojo";

/** Ojos de dios en la orilla de las páginas de texto: uno grande cortado por el borde y uno pequeño. Solo en pantallas anchas. */
export function PageOjo({ flip = false }: { flip?: boolean }) {
  return (
    <>
      <Ojo className={`ojo page__big ${flip ? "page__big--l" : ""}`} size={380} colors={PALETTES.calido} sticks rotate={flip ? -14 : 14} />
      <Ojo className={`ojo page__small ${flip ? "page__small--l" : ""}`} size={48} colors={PALETTES.frio} rotate={flip ? 20 : -20} />
    </>
  );
}
