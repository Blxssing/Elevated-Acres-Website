import type { ReactNode } from "react";
import { PlaceholderNote } from "@/components/Placeholder";
import { LandSceneMotion } from "./LandSceneMotion";

/*
  "How buying a plot works" as a drawn motion graphic, scrubbed by the scroll.

  The scene is plain SVG, projected here at build time from a flat plan of the land (u across,
  v away from the viewer) so the fields, the road and the boundary lines converge on one
  horizon. Nothing in it is a photograph of a development, and nothing names a real place.

  Its resting state is the finished scene: every line drawn, the route walked, the beacons up,
  the plot marked. That is what shows without JavaScript and under reduced motion. When the
  scroll scene runs (LandSceneMotion), the section grows to three screens, the stage holds on
  screen, and each part plays its keyframes 1:1 with the scroll.
*/

export type Step = { title: string; body: string };

/* ------------------------------------------------------------------ projection */
const W = 800;
const H = 600;
const CX = 400;
const HORIZON = 120;
const GROUND = 680; // y of v = 0 (just below the frame, so the nearest field bleeds off)
const HALF_W = 420; // x offset of u = 1 at v = 0
const K = 2.2; // depth falloff

type Pt = [number, number];
const proj = (u: number, v: number): Pt => {
  const s = 1 / (1 + K * v);
  return [CX + u * HALF_W * s, HORIZON + (GROUND - HORIZON) * s];
};
const f = (n: number) => Math.round(n * 10) / 10;
const pts = (list: Pt[]) => list.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");
const line = (a: Pt, b: Pt) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
const quad = (u0: number, u1: number, v0: number, v1: number): Pt[] => [
  proj(u0, v0),
  proj(u1, v0),
  proj(u1, v1),
  proj(u0, v1),
];

/* ------------------------------------------------------------------ the plan */
const ROAD = 0.1;
const LEFT = [-3.4, -2.3, -1.55, -0.85, -ROAD];
const RIGHT = [ROAD, 0.72, 1.35, 2.05, 3.4];
const ROWS = [-0.05, 0.3, 0.62, 0.95, 1.35, 1.82, 2.4, 3.2, 4.4, 6.4];
const FAR = ROWS[ROWS.length - 1];

const FIELD = ["#1f4a28", "#2a5a30", "#36683a", "#4a7340", "#5d7a3f", "#6f7f44", "#24502c", "#3d6a36"];
// a fixed shuffle, so neighbouring fields differ and the build is deterministic
const fieldColour = (i: number, j: number) => FIELD[(i * 5 + j * 3 + ((i * j) % 3)) % FIELD.length];

type Field = { key: string; poly: Pt[]; fill: string; rows?: string };
const fields: Field[] = [];
for (const [side, cols] of [
  ["l", LEFT],
  ["r", RIGHT],
] as const) {
  for (let i = 0; i < cols.length - 1; i++) {
    for (let j = 0; j < ROWS.length - 1; j++) {
      const [u0, u1, v0, v1] = [cols[i], cols[i + 1], ROWS[j], ROWS[j + 1]];
      // crop rows on every third field, running away from the viewer
      let rows: string | undefined;
      if ((i + j) % 3 === 0) {
        const n = 7;
        rows = Array.from({ length: n - 1 }, (_, k) => {
          const u = u0 + ((u1 - u0) * (k + 1)) / n;
          return line(proj(u, v0), proj(u, v1));
        }).join("");
      }
      fields.push({
        key: `${side}${i}-${j}`,
        poly: quad(u0, u1, v0, v1),
        fill: fieldColour(i + (side === "r" ? 4 : 0), j),
        rows,
      });
    }
  }
}

/** Boundary lines, near ones first so the draw runs away from the viewer. */
const boundaries: string[] = [];
for (const v of ROWS.slice(1)) {
  boundaries.push(line(proj(LEFT[0], v), proj(-ROAD, v)) + line(proj(ROAD, v), proj(RIGHT[RIGHT.length - 1], v)));
}
const colLines = [...LEFT, ...RIGHT].map((u) => line(proj(u, ROWS[0]), proj(u, FAR)));

/** The chosen plot and the other candidates (plan centres). */
const PLOT = { u0: RIGHT[0], u1: RIGHT[1], v0: ROWS[1], v1: ROWS[2] };
const plotPoly = quad(PLOT.u0 + 0.04, PLOT.u1 - 0.04, PLOT.v0 + 0.03, PLOT.v1 - 0.03);
const plotCentre: [number, number] = [(PLOT.u0 + PLOT.u1) / 2, (PLOT.v0 + PLOT.v1) / 2];
const candidates: { key: string; at: [number, number]; chosen?: boolean }[] = [
  { key: "a", at: [-0.48, 0.78] },
  { key: "b", at: [plotCentre[0], plotCentre[1]], chosen: true },
  { key: "c", at: [1.02, 1.15] },
  { key: "d", at: [-1.2, 1.58] },
  { key: "e", at: [0.41, 1.58] },
];

/** The walk: up the road from the near edge, then across to the plot's middle. */
const routePlan: [number, number][] = [
  [0, -0.05],
  [0, plotCentre[1]],
  [plotCentre[0], plotCentre[1]],
];
const routePts = routePlan.map(([u, v]) => proj(u, v));
const route = routePts.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");

/** Trees along the far edge and down the road, smaller with distance. */
const trees: { x: number; y: number; r: number; tone: number }[] = [];
for (let k = 0; k <= 46; k++) {
  const u = -3.4 + (6.8 * k) / 46;
  const [x, y] = proj(u, FAR + 0.02);
  trees.push({ x, y: y - 2, r: 4.2 + ((k * 7) % 5) * 0.7, tone: k % 3 });
}

/* ------------------------------------------------------------------ parts */
function Pin({ at, chosen = false, id }: { at: [number, number]; chosen?: boolean; id: string }) {
  const [x, y] = proj(at[0], at[1]);
  const s = 0.75 + 0.35 / (1 + K * at[1]);
  return (
    <g transform={`translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})`}>
      <ellipse className="ls-pin-shadow" data-pin={id} cx="0" cy="0" rx="9" ry="3.5" fill="#0b1f0e" opacity="0.45" />
      <g className="ls-pin" data-pin={id} data-chosen={chosen ? "" : undefined}>
        <path
          d="M0 0C-3-7-14-15-14-26A14 14 0 0 1 14-26C14-15 3-7 0 0Z"
          fill={chosen ? "#e6c487" : "#c9a56a"}
          stroke="#0b1f0e"
          strokeWidth="1.5"
        />
        <circle cx="0" cy="-26" r="5" fill="#0b1f0e" />
      </g>
    </g>
  );
}

export function LandScene({
  steps,
  action,
  headingId = "how-h",
}: {
  steps: Step[];
  /** The one action, outside the steps list (phone steps sit at opacity 0 while not current). */
  action?: ReactNode;
  headingId?: string;
}) {
  const [rx0, ry0] = routePts[0];
  const corners = plotPoly;
  const [pinX, pinY] = proj(plotCentre[0], plotCentre[1]);
  const [tagX, tagY] = [pinX, pinY - 40]; // the tag sits over the chosen pin, clear of a phone's side crop

  return (
    <section id="how-it-works" className="ls bg-ivory-50" data-ls="" aria-labelledby={headingId}>
      <div className="wrap container-page">
        <div className="ls__stage">
          <div className="ls__head">
            <h2 id={headingId} className="type-h2">
              How buying a plot works
            </h2>
            <div className="mt-4 max-w-[46ch]">
              <PlaceholderNote>These steps are a draft. The society will confirm or correct them.</PlaceholderNote>
            </div>
          </div>

          <div className="ls__bars" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.title} className="ls__bar">
                <span className="ls__fill" data-step={i} />
              </span>
            ))}
          </div>

          <ol className="ls__steps">
            {steps.map((s, i) => (
              <li key={s.title} className="ls__step" data-step={i}>
                <span className="ls__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {action && <div className="ls__cta">{action}</div>}

          <div className="ls__scene">
            <svg
              className="ls__svg"
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="xMidYMid slice"
              role="img"
              aria-label="Drawing of fields divided into plots. Pins mark plots that fit, a route leads from the road to one plot, four beacons mark its corners and the plot is shaded gold."
            >
              <defs>
                <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0b1f0e" />
                  <stop offset="0.7" stopColor="#1a4425" />
                  <stop offset="1" stopColor="#3b5a2e" />
                </linearGradient>
                <radialGradient id="ls-glow" cx="0.5" cy="1" r="0.75">
                  <stop offset="0" stopColor="#e6c487" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#e6c487" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ls-haze" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1a4425" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#1a4425" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* sky, glow, hills */}
              <rect width={W} height={HORIZON + 4} fill="url(#ls-sky)" />
              <ellipse cx={CX} cy={HORIZON} rx="520" ry="120" fill="url(#ls-glow)" />
              <path
                d={`M0 ${HORIZON - 26}Q140 ${HORIZON - 62} 300 ${HORIZON - 30}T560 ${HORIZON - 40}T${W} ${HORIZON - 34}V${HORIZON + 4}H0Z`}
                fill="#163a20"
              />
              <path
                d={`M0 ${HORIZON - 8}Q200 ${HORIZON - 30} 420 ${HORIZON - 12}T${W} ${HORIZON - 14}V${HORIZON + 4}H0Z`}
                fill="#12301a"
              />

              {/* land */}
              <rect y={HORIZON} width={W} height={H - HORIZON} fill="#1a4425" />
              <g>
                {fields.map((fl) => (
                  <g key={fl.key}>
                    <polygon points={pts(fl.poly)} fill={fl.fill} />
                    {fl.rows && <path d={fl.rows} stroke="#0b1f0e" strokeOpacity="0.18" strokeWidth="1" fill="none" />}
                  </g>
                ))}
              </g>
              {/* murram road */}
              <polygon points={pts(quad(-ROAD, ROAD, ROWS[0], FAR))} fill="#9a6a43" />
              <path
                d={line(proj(0, ROWS[0]), proj(0, FAR))}
                stroke="#c49a6c"
                strokeWidth="1.5"
                strokeDasharray="10 12"
                fill="none"
                opacity="0.6"
              />
              {/* far haze over the fields */}
              <rect y={HORIZON} width={W} height="90" fill="url(#ls-haze)" />
              {/* trees */}
              <g>
                {trees.map((t, k) => (
                  <circle key={k} cx={f(t.x)} cy={f(t.y)} r={f(t.r)} fill={["#0f2a16", "#163a20", "#12301a"][t.tone]} />
                ))}
              </g>

              {/* gold boundary lines: drawn by the scroll (pathLength 1) */}
              <g fill="none" stroke="#c9a56a" strokeWidth="1.4" strokeOpacity="0.75" strokeLinecap="round">
                {boundaries.map((d, i) => (
                  <path key={`r${i}`} className="ls-draw" data-draw={i} d={d} pathLength={1} />
                ))}
                {colLines.map((d, i) => (
                  <path key={`c${i}`} className="ls-draw" data-draw={i} d={d} pathLength={1} />
                ))}
              </g>

              {/* the chosen plot: gold fill and a bright outline */}
              <polygon className="ls-plot-fill" points={pts(plotPoly)} fill="#c9a56a" opacity="0.5" />
              <polygon
                className="ls-plot-line"
                points={pts(plotPoly)}
                pathLength={1}
                fill="none"
                stroke="#f0d49b"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* the route from the road to the plot, and the walker */}
              <path
                className="ls-route"
                d={route}
                pathLength={1}
                fill="none"
                stroke="#fbf8f2"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1"
              />
              <g className="ls-walker" data-points={JSON.stringify(routePts.map(([x, y]) => [f(x - rx0), f(y - ry0)]))}>
                <g transform={`translate(${f(rx0)} ${f(ry0)})`}>
                  <circle r="11" fill="#fbf8f2" opacity="0.25" />
                  <circle r="6" fill="#fbf8f2" stroke="#0b1f0e" strokeWidth="2" />
                </g>
              </g>

              {/* pins on the plots that fit */}
              {candidates.map((c) => (
                <Pin key={c.key} id={c.key} at={c.at} chosen={c.chosen} />
              ))}

              {/* beacons at the four corners */}
              {corners.map(([x, y], i) => (
                <g key={i} transform={`translate(${f(x)} ${f(y)})`}>
                  <g className="ls-beacon" data-beacon={i}>
                    <rect
                      x="-3.5"
                      y="-15"
                      width="7"
                      height="15"
                      rx="1.5"
                      fill="#fbf8f2"
                      stroke="#0b1f0e"
                      strokeWidth="1.5"
                    />
                    <rect x="-3.5" y="-15" width="7" height="5" rx="1.5" fill="#c9a56a" />
                  </g>
                </g>
              ))}

              {/* the tag */}
              <g transform={`translate(${f(tagX)} ${f(tagY)})`}>
                <g className="ls-tag">
                  <rect x="-58" y="-40" width="116" height="34" rx="17" fill="#fbf8f2" />
                  <circle cx="-38" cy="-23" r="7" fill="#c9a56a" />
                  <text
                    x="-25"
                    y="-18"
                    fill="#12301a"
                    style={{ font: "600 15px var(--font-sans), system-ui, sans-serif" }}
                  >
                    Your plot
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <LandSceneMotion />
    </section>
  );
}
