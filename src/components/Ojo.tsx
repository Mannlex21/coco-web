// «Ojo de Dios» (Tsikuri): rombos concentricos de colores. Motivo propio inspirado en el arte wixárika.
export const PALETTES = {
  calido: ["#F26A1B", "#FFB547", "#D6247E", "#FFFFFF", "#1F9D8F", "#FFB547"],
  frio: ["#1F9D8F", "#FFFFFF", "#F26A1B", "#D6247E", "#FFB547", "#1F9D8F"],
  magenta: ["#D6247E", "#FFB547", "#F26A1B", "#FFFFFF", "#1F9D8F", "#D6247E"],
} as const;

/** Paleta con el color de rol de una app como capa principal. */
export const rolePalette = (role: string): string[] => [role, "#FFB547", "#FFFFFF", "#D6247E", "#F26A1B", role];

interface Props {
  size?: number;
  colors?: readonly string[];
  /** Palitos cruzados con borlas en las puntas (como el ojo de dios tejido). */
  sticks?: boolean;
  /** Inclinación en grados (el tejido real nunca está perfectamente recto). */
  rotate?: number;
  className?: string;
}

export function Ojo({ size = 96, colors = PALETTES.calido, sticks = false, rotate = 0, className }: Props) {
  const n = colors.length;
  const R = 46;
  return (
    <svg aria-hidden="true" focusable="false" className={className} width={size} height={size} viewBox="-60 -60 120 120" style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}>
      {sticks && (
        <g stroke="#8E2A1E" strokeWidth="2.6" strokeLinecap="round">
          <line x1="-56" y1="0" x2="56" y2="0" />
          <line x1="0" y1="-56" x2="0" y2="56" />
        </g>
      )}
      {colors.map((c, k) => {
        const r = R * (1 - (k / n) * 0.88);
        return <polygon key={k} points={`0,${-r} ${r},0 0,${r} ${-r},0`} fill={c} stroke="#F4F3EE" strokeWidth="0.6" strokeOpacity="0.5" />;
      })}
      {sticks && (
        <g fill="#D6247E">
          {[[-56, 0], [56, 0], [0, -56], [0, 56]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3.6" />
          ))}
        </g>
      )}
    </svg>
  );
}
