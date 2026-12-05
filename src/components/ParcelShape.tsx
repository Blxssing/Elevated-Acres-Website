/** Small plan-view plot outline used on placeholder project cards. Illustrative only. */
const SHAPES = [
  "M18,22 L182,14 L190,104 L24,112 Z",
  "M14,30 L150,12 L192,60 L176,112 L20,104 Z",
  "M24,16 L186,24 L176,110 L60,112 L14,70 Z",
];

export function ParcelShape({ variant = 0 }: { variant?: number }) {
  const d = SHAPES[variant % SHAPES.length];
  const pts = d
    .replace(/[MZ]/g, "")
    .split("L")
    .map((p) => p.trim().split(",").map(Number));
  return (
    <svg viewBox="0 0 206 126" className="h-full w-full" aria-hidden="true" focusable="false">
      <g stroke="#1c6605" strokeOpacity="0.18" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M-10,${30 + i * 22} C60,${10 + i * 22} 120,${50 + i * 22} 220,${20 + i * 22}`} />
        ))}
      </g>
      <path d={d} fill="#1c6605" fillOpacity="0.1" stroke="#1c6605" strokeWidth="2" strokeDasharray="7 5" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="#fef9b7" stroke="#123f04" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
