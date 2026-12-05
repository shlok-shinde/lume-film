// Biro drawings of the Lume One. There are no product photographs yet; these stand in for them and
// should be replaced by real photography of the camera when it exists.

import { useId } from "react";

// an id that is safe inside url(#…)
const useSvgId = (name: string) => name + useId().replace(/[^a-zA-Z0-9]/g, "");

type DrawingProps = { className?: string; title?: string };

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function radial(cx: number, cy: number, r1: number, r2: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return {
    x1: +(cx + r1 * Math.cos(a)).toFixed(2),
    y1: +(cy + r1 * Math.sin(a)).toFixed(2),
    x2: +(cx + r2 * Math.cos(a)).toFixed(2),
    y2: +(cy + r2 * Math.sin(a)).toFixed(2),
  };
}

export function CameraFront({ className, title = "Drawing of the Lume One from the front" }: DrawingProps) {
  const lens = { cx: 332, cy: 302 };
  const leather = useSvgId("leather");
  return (
    <svg viewBox="0 0 800 440" className={className} role="img" aria-label={title}>
      <defs>
         <pattern id={leather} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.25" fill="currentColor" opacity="0.55" />
          <circle cx="7" cy="7" r="0.9" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      <g {...line}>
        <g data-part="top">
        {/* rewind knob */}
        <rect x="118" y="112" width="74" height="40" rx="8" />
        {range(11).map((i) => <line key={`rw${i}`} x1={125 + i * 6} y1="117" x2={125 + i * 6} y2="147" strokeWidth="1.2" />)}
        {/* accessory shoe */}
        <rect x="372" y="124" width="96" height="28" rx="4" />
        <path d="M380 133 H460 M380 143 H460" strokeWidth="1.4" />
        {/* shutter dial and release */}
        <rect x="560" y="104" width="100" height="48" rx="10" />
        {range(15).map((i) => <line key={`sd${i}`} x1={567 + i * 6} y1="109" x2={567 + i * 6} y2="147" strokeWidth="1.2" />)}
        <rect x="596" y="86" width="28" height="18" rx="6" />
        {/* advance lever */}
        <path d="M668 126 L742 116 Q754 115 752 125 L674 140 Z" />
        </g>
        {/* body */}
        <g data-part="chassis">
        <rect x="56" y="150" width="688" height="232" rx="48" fill="var(--drawing-fill, var(--color-paper))" />
        <circle cx="60" cy="182" r="8" />
        <circle cx="740" cy="182" r="8" />
        </g>
        <g data-part="covering">
        <rect x="72" y="206" width="656" height="144" fill={`url(#${leather})`} stroke="none" />
        <path d="M72 206 H728 M72 350 H728" />
        </g>
        {/* rangefinder window, frame window, viewfinder window */}
        <g data-part="windows">
        <rect x="104" y="164" width="62" height="30" rx="8" fill="var(--drawing-fill, var(--color-paper))" />
        <path d="M114 186 L130 170" strokeWidth="1.4" />
        <rect x="244" y="162" width="124" height="34" rx="5" fill="var(--drawing-fill, var(--color-paper))" />
        {range(23).map((i) => <line key={`fw${i}`} x1={250 + i * 5} y1="166" x2={250 + i * 5} y2="192" strokeWidth="0.9" />)}
        <rect x="566" y="160" width="128" height="38" rx="10" fill="var(--drawing-fill, var(--color-paper))" />
        <path d="M580 190 L604 166 M598 190 L614 174" strokeWidth="1.4" />
        </g>
        {/* lens: mount, aperture ring, focus ring, bezel, glass */}
        <g data-part="lens">
        <circle cx={lens.cx} cy={lens.cy} r="104" fill="var(--drawing-fill, var(--color-paper))" />
        <circle cx={lens.cx} cy={lens.cy} r="97" />
        {range(36).map((i) => <line key={`ap${i}`} {...radial(lens.cx, lens.cy, 91, 97, i * 10)} strokeWidth="1.2" />)}
        <circle cx={lens.cx} cy={lens.cy} r="86" />
        {range(72).map((i) => <line key={`fr${i}`} {...radial(lens.cx, lens.cy, 72, 86, i * 5)} strokeWidth="1" />)}
        <circle cx={lens.cx} cy={lens.cy} r="70" />
        <circle cx={lens.cx} cy={lens.cy} r="58" />
        <circle cx={lens.cx} cy={lens.cy} r="44" fill="var(--drawing-fill, var(--color-paper))" />
        <path d="M306 286 A32 32 0 0 1 344 266" strokeWidth="1.6" />
        <path d="M352 318 A26 26 0 0 1 336 330" strokeWidth="1.2" />
        <circle cx="318" cy="292" r="4" fill="currentColor" stroke="none" />
        {/* lens release */}
        <circle cx="462" cy="262" r="10" />
        <circle cx="462" cy="262" r="4" />
        </g>
        {/* where the camera sits on the desk */}
        <path data-part="chassis" d="M110 420 H700 M150 428 H660 M200 435 H600" strokeWidth="1.2" opacity="0.6" />
      </g>
      <text data-part="name" x="472" y="186" textAnchor="middle" fill="currentColor" style={{ font: "400 19px var(--font-young-serif)" }}>
        Lume One
      </text>
    </svg>
  );
}

const SPEEDS = ["B", "1", "2", "4", "8", "15", "30", "60", "125", "250", "500", "1000"];

export function ShutterDial({ className, title = "Drawing of the shutter speed dial, from 1 second to 1/1000 and B" }: DrawingProps) {
  const c = 200;
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={title}>
      <g {...line}>
        <path d="M200 12 L190 -2 H210 Z" fill="currentColor" transform="translate(0 6)" />
        <circle cx={c} cy={c} r="172" />
        {range(96).map((i) => <line key={`k${i}`} {...radial(c, c, 160, 172, i * 3.75)} strokeWidth="1.1" />)}
        <circle cx={c} cy={c} r="156" />
        <circle cx={c} cy={c} r="50" />
        <circle cx={c} cy={c} r="38" />
        <circle cx={c} cy={c} r="12" fill="currentColor" />
      </g>
      {SPEEDS.map((s, i) => {
        // 1/125 sits under the index mark at the top
        const deg = -90 + (i - 8) * 30;
        const a = (deg * Math.PI) / 180;
        return (
          <text key={s} x={c + 112 * Math.cos(a)} y={c + 112 * Math.sin(a) + 8} textAnchor="middle" fill="currentColor"
            style={{ font: `${s === "125" ? 600 : 400} 24px var(--font-source-serif)` }}>
            {s}
          </text>
        );
      })}
    </svg>
  );
}

function Corners({ inset, w, h, len }: { inset: number; w: number; h: number; len: number }) {
  const x1 = inset, y1 = inset * 0.75, x2 = w - inset, y2 = h - inset * 0.75;
  return (
    <path d={`M${x1} ${y1 + len} V${y1} H${x1 + len} M${x2 - len} ${y1} H${x2} V${y1 + len} M${x2} ${y2 - len} V${y2} H${x2 - len} M${x1 + len} ${y2} H${x1} V${y2 - len}`} />
  );
}

export function FinderFrame({ className, title = "Drawing of the viewfinder with the 35, 50 and 90 mm framelines and the rangefinder patch" }: DrawingProps) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={title}>
      <g {...line}>
        <rect x="8" y="8" width="384" height="284" rx="26" />
        <Corners inset={34} w={400} h={300} len={34} />
        <Corners inset={70} w={400} h={300} len={26} />
        <Corners inset={124} w={400} h={300} len={18} />
        <rect x="170" y="128" width="60" height="44" rx="5" fill="currentColor" fillOpacity="0.18" />
      </g>
      {[["35", 44, 60], ["50", 80, 88], ["90", 134, 128]].map(([t, x, y]) => (
        <text key={t} x={x} y={y} fill="currentColor" style={{ font: "400 15px var(--font-source-serif)" }}>{t}</text>
      ))}
    </svg>
  );
}

export function MountFront({ className, title = "Drawing of the Leica M bayonet mount on the camera body" }: DrawingProps) {
  const c = 200;
  const throat = useSvgId("throat");
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={title}>
      <defs>
        <clipPath id={throat}><circle cx={c} cy={c} r="112" /></clipPath>
      </defs>
      <g {...line}>
        <rect x="14" y="14" width="372" height="372" rx="48" />
        <circle cx={c} cy={c} r="170" />
        <circle cx={c} cy={c} r="150" />
        {[20, 140, 260].map((d) => (
          <path key={d} d={(() => {
            const a1 = (d * Math.PI) / 180, a2 = ((d + 70) * Math.PI) / 180;
            const p = (r: number, a: number) => `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`;
            return `M${p(112, a1)} L${p(138, a1)} A138 138 0 0 1 ${p(138, a2)} L${p(112, a2)}`;
          })()} />
        ))}
        <circle cx={c} cy={c} r="112" />
         <g clipPath={`url(#${throat})`} strokeWidth="1.2">
          {range(23).map((i) => <line key={`cu${i}`} x1="80" y1={92 + i * 10} x2="320" y2={92 + i * 10} />)}
        </g>
        {[45, 135, 225, 315].map((d) => {
          const a = (d * Math.PI) / 180;
          const x = c + 160 * Math.cos(a), y = c + 160 * Math.sin(a);
          return <g key={d}><circle cx={x} cy={y} r="6" /><path d={`M${x - 4} ${y} H${x + 4}`} strokeWidth="1.2" /></g>;
        })}
        <circle cx={c + 150 * Math.cos(-1.05)} cy={c + 150 * Math.sin(-1.05) - 0} r="5" fill="currentColor" />
        <circle cx="352" cy="96" r="14" />
      </g>
    </svg>
  );
}

export function CameraTop({ className, title = "Drawing of the Lume One from above" }: DrawingProps) {
  return (
    <svg viewBox="0 0 800 300" className={className} role="img" aria-label={title}>
      <g {...line}>
        <rect x="56" y="40" width="688" height="100" rx="50" />
        <rect x="236" y="140" width="196" height="120" rx="12" />
        {range(27).map((i) => <line key={`kr${i}`} x1={246 + i * 7} y1="168" x2={246 + i * 7} y2="210" strokeWidth="1.1" />)}
        <path d="M236 168 H432 M236 210 H432" />
        <circle cx="150" cy="90" r="34" />
        <circle cx="150" cy="90" r="22" />
        <rect x="372" y="64" width="96" height="52" rx="6" />
        <path d="M382 76 H458 M382 104 H458" strokeWidth="1.3" />
        <circle cx="610" cy="90" r="42" />
        {range(32).map((i) => <line key={`d${i}`} {...radial(610, 90, 36, 42, i * 11.25)} strokeWidth="1" />)}
        <circle cx="610" cy="90" r="14" fill="currentColor" />
        <path d="M660 70 L760 52 Q772 52 770 62 L664 92" />
        <circle cx="64" cy="90" r="7" />
        <circle cx="736" cy="90" r="7" />
      </g>
      <text x="610" y="148" textAnchor="middle" fill="currentColor" style={{ font: "400 15px var(--font-source-serif)" }}>125</text>
    </svg>
  );
}
