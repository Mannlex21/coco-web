const ACC = ["#F26A1B", "#FFB547", "#D6247E", "#1F9D8F"];

/** Franja de triángulos alternados inspirada en el arte wixárika (motivo propio, no una reproducción). */
export function MotifBand({ height = 28, flip = false }: { height?: number; flip?: boolean }) {
  const n = 40;
  const w = 100 / n;
  const tris = Array.from({ length: n }, (_, i) => {
    const x0 = i * w;
    const x1 = x0 + w;
    const up = (i % 2 === 0) !== flip;
    const pts = up ? `${x0},${height} ${x1},${height} ${(x0 + x1) / 2},0` : `${x0},0 ${x1},0 ${(x0 + x1) / 2},${height}`;
    return <polygon key={i} points={pts} fill={ACC[i % 4]} />;
  });
  return (
    <svg aria-hidden="true" className="motif" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" height={height}>
      {tris}
    </svg>
  );
}

/** Rombo anidado decorativo. */
export function Diamond({ size = 64, colors = ["#FFB547", "#F26A1B", "#D6247E", "#FFFFFF"], className }: { size?: number; colors?: string[]; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="-50 -50 100 100">
      {colors.map((c, k) => {
        const r = 50 * (1 - k * 0.24);
        return <polygon key={k} points={`0,${-r} ${r},0 0,${r} ${-r},0`} fill={c} />;
      })}
    </svg>
  );
}
