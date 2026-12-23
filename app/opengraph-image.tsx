import { ImageResponse } from "next/og";

// No `runtime = "edge"`: the image is rendered once at build time, so a
// broken layout fails the build instead of serving an empty image.
export const alt = "Mohamed Idbenouakrim — Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme colours from globals.css (CSS variables don't work in here)
const BG = "#0b0f14";
const FG = "#e6edf3";
const MUTED = "#9aa7b4";
const FAINT = "#5b6773";
const ACCENT = "#7cf5c3";

// Small feed-forward network echoing the hero
const LAYERS = [3, 5, 5, 2].map((count, l) =>
  Array.from({ length: count }, (_, i) => ({ x: 700 + l * 145, y: 60 + (510 * (i + 0.5)) / count })),
);
const EDGES = LAYERS.slice(0, -1).flatMap((layer, l) =>
  layer.flatMap((a) => LAYERS[l + 1].map((b) => ({ a, b }))),
);
/** One lit path through the network: node index per layer. */
const SIGNAL = [0, 1, 3, 1].map((i, l) => LAYERS[l][i]);

// Satori requires display: flex on any element with more than one child.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: BG, color: FG }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          {EDGES.map(({ a, b }, i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={MUTED} strokeOpacity={0.14} strokeWidth={1.5} />
          ))}
          {SIGNAL.slice(1).map((b, i) => (
            <line key={i} x1={SIGNAL[i].x} y1={SIGNAL[i].y} x2={b.x} y2={b.y} stroke={ACCENT} strokeWidth={3} />
          ))}
          {LAYERS.flat().map((n, i) => {
            const lit = SIGNAL.includes(n);
            return (
              <circle key={i} cx={n.x} cy={n.y} r={9} fill={lit ? ACCENT : BG} stroke={lit ? ACCENT : FAINT} strokeWidth={2.5} />
            );
          })}
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 680,
            height: "100%",
            padding: "64px 0 64px 72px",
          }}
        >
          <div style={{ display: "flex", fontSize: 30 }}>
            <span>mohamed</span>
            <span style={{ color: ACCENT }}>.ml</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 56, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
              Machine learning engineer who ships models
            </div>
            <div style={{ fontSize: 56, lineHeight: 1.08, letterSpacing: "-0.03em", color: FAINT }}>
              all the way to production.
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28, lineHeight: 1.45 }}>
            <div>Mohamed Idbenouakrim</div>
            <div style={{ color: MUTED }}>Python · FastAPI · React · Casablanca</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
