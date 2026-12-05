/**
 * The hero picture: a surveyor's plan. Contour lines say "elevated", parcel lines say
 * "acres", beacons mark the corners of one plot. It is an illustration, not a map of any
 * real project, so it carries no names, sizes or measurements.
 */

const COLS = 4;
const ROWS = 3;
const W = 92; // plot width in plan units
const H = 70; // plot height
const PICK = { c: 2, r: 1 }; // the highlighted plot

// Contour rings: one hill shape scaled around a centre. Stroke stays 1.25px at every scale.
const HILL =
  "M0,-100 C55,-98 104,-62 112,-12 C120,40 86,92 30,104 C-28,116 -96,96 -114,40 C-130,-12 -100,-74 -52,-94 C-36,-100 -18,-101 0,-100 Z";
const RINGS = [0.45, 0.8, 1.15, 1.5, 1.85, 2.2, 2.6, 3.05];

export function SurveyPlan({ className = "" }: { className?: string }) {
  const x0 = 0;
  const y0 = 0;
  const gridW = COLS * W;
  const gridH = ROWS * H;
  const px = x0 + PICK.c * W;
  const py = y0 + PICK.r * H;
  const corners = [
    [px, py],
    [px + W, py],
    [px + W, py + H],
    [px, py + H],
  ];

  return (
    <svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="plan-gold" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#cb801a" />
          <stop offset="0.5" stopColor="#f2d98a" />
          <stop offset="0.7" stopColor="#fef9b7" />
          <stop offset="1" stopColor="#cb801a" />
        </linearGradient>
        <path id="plan-hill" d={HILL} />
      </defs>

      {/* Contours */}
      <g transform="translate(430 210)" fill="none" stroke="#fef9b7" strokeOpacity="0.2">
        {RINGS.map((s) => (
          <use key={s} href="#plan-hill" transform={`scale(${s})`} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      {/* Index contour, drawn heavier as on a printed plan */}
      <g transform="translate(430 210)" fill="none" stroke="#fef9b7" strokeOpacity="0.38">
        <use href="#plan-hill" transform="scale(1.5)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </g>

      {/* Subdivision, laid on the slope at an angle */}
      <g transform="translate(222 148) rotate(-9) skewX(-8)">
        {/* access road along the lower edge */}
        <rect x={x0 - 8} y={y0 + gridH + 10} width={gridW + 16} height="22" fill="#0e2a05" fillOpacity="0.55" />
        <line x1={x0 - 8} y1={y0 + gridH + 21} x2={x0 + gridW + 8} y2={y0 + gridH + 21} stroke="#fef9b7" strokeOpacity="0.5" strokeDasharray="10 8" strokeWidth="1.5" />

        {/* highlighted plot */}
        <rect x={px} y={py} width={W} height={H} fill="url(#plan-gold)" fillOpacity="0.92" />

        {/* plot lines */}
        <g stroke="#ffffff" strokeOpacity="0.62" strokeWidth="1.5" fill="none">
          <rect x={x0} y={y0} width={gridW} height={gridH} strokeOpacity="0.85" strokeWidth="2" />
          {Array.from({ length: COLS - 1 }, (_, i) => (
            <line key={`c${i}`} x1={x0 + (i + 1) * W} y1={y0} x2={x0 + (i + 1) * W} y2={y0 + gridH} />
          ))}
          {Array.from({ length: ROWS - 1 }, (_, i) => (
            <line key={`r${i}`} x1={x0} y1={y0 + (i + 1) * H} x2={x0 + gridW} y2={y0 + (i + 1) * H} />
          ))}
        </g>

        {/* boundary of the highlighted plot, surveyed in on load */}
        <rect
          x={px}
          y={py}
          width={W}
          height={H}
          fill="none"
          stroke="#0e2a05"
          strokeWidth="2.5"
          pathLength={1}
          className="survey-draw"
        />

        {/* grid-corner pegs */}
        <g fill="#ffffff" fillOpacity="0.7">
          {Array.from({ length: (COLS + 1) * (ROWS + 1) }, (_, i) => {
            const cx = x0 + (i % (COLS + 1)) * W;
            const cy = y0 + Math.floor(i / (COLS + 1)) * H;
            return <circle key={i} cx={cx} cy={cy} r="2.5" />;
          })}
        </g>

        {/* beacons at the highlighted plot's corners */}
        {corners.map(([cx, cy], i) => (
          <g key={i} className="survey-beacon" style={{ animationDelay: `${1.5 + i * 0.12}s` }}>
            <circle cx={cx} cy={cy} r="7.5" fill="#fef9b7" stroke="#0e2a05" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="2.2" fill="#990100" />
          </g>
        ))}
      </g>

      {/* North point */}
      <g transform="translate(598 418)" fill="#fef9b7">
        <path d="M0,-26 L9,10 L0,4 L-9,10 Z" fillOpacity="0.9" />
        <text x="0" y="30" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="600" fontSize="18">
          N
        </text>
      </g>
    </svg>
  );
}
