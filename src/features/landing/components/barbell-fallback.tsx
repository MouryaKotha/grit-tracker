/** Static drawing of the barbell for no-WebGL devices and while the 3D scene loads. */
export function BarbellFallback() {
  const plates = [
    { h: 180, w: 22, c: "#161616" },
    { h: 180, w: 18, c: "#1c1c1c" },
    { h: 156, w: 15, c: "#222" },
    { h: 124, w: 12, c: "#2a2a2a" },
    { h: 84, w: 10, c: "#e9e7e1" },
  ];
  let x = 0;
  const left = plates.map((p) => {
    const r = { ...p, x };
    x += p.w + 3;
    return r;
  });
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <svg viewBox="0 0 600 240" className="w-full max-w-xl">
        <rect x="40" y="114" width="520" height="12" rx="3" fill="#c8c6bf" />
        <rect x="255" y="113" width="90" height="14" rx="3" fill="#9c9a94" />
        {left.map((p, i) => (
          <g key={i}>
            <rect x={150 - p.x - p.w} y={120 - p.h / 2} width={p.w} height={p.h} rx="3" fill={p.c} stroke="#383838" />
            <rect x={450 + p.x} y={120 - p.h / 2} width={p.w} height={p.h} rx="3" fill={p.c} stroke="#383838" />
          </g>
        ))}
        <ellipse cx="300" cy="222" rx="230" ry="8" fill="#000" opacity="0.5" />
      </svg>
    </div>
  );
}
