/** Logotipo «coco» (mismas medidas que CocoWordmark de las apps). */
export function Wordmark({ width = 220, ink = "#161412", accent = "#2BB673", leaf = "#FFB547", title = "Coco" }: { width?: number; ink?: string; accent?: string; leaf?: string; title?: string }) {
  const stroke = { strokeWidth: 13, strokeLinecap: "round" as const, fill: "none" };
  return (
    <svg role="img" aria-label={title} width={width} height={(width * 120) / 300} viewBox="0 0 300 120">
      <path d="M 82.05 49 A 22 22 0 1 0 82.05 71" stroke={ink} {...stroke} />
      <path d="M 121 38 A 22 22 0 1 1 121 82 A 22 22 0 1 1 121 38" stroke={ink} {...stroke} />
      <path d="M 198.05 49 A 22 22 0 1 0 198.05 71" stroke={ink} {...stroke} />
      <path d="M 237 38 A 22 22 0 1 1 237 82 A 22 22 0 1 1 237 38" stroke={accent} {...stroke} />
      <path d="M0 0 C -7.2 -6 -6.7 -17.3 0 -24 C 6.7 -17.3 7.2 -6 0 0 Z" fill={leaf} transform="translate(249.7 36.1) rotate(28)" />
    </svg>
  );
}
