import { useLayoutEffect, useRef, useState } from "react";

/**
 * Whole-page background: one base colour for every section, plus grainy multi-colour
 * orbs placed around section boundaries to mark where each section starts.
 *
 * Sections mark themselves with `data-flow="<key>"`; orbs are anchored either to a
 * boundary ("a|b": the line where section b starts) or inside a section ("key" + fy).
 * The grain (`--grain`, index.css) is one overlay layer on top of everything.
 */

/**
 * Nested colours, Spotify Wrapped / Apple TV style: an off-centre core, an inner glow,
 * and outer rings that fade out. [core, inner, middle, ring, outer ring]
 */
const PALETTES = {
  sunset: ["#FF6FB5", "#4FD8F0", "#8F88FF", "#FF8A3D", "#FFD56B"],
  lagoon: ["#FFD56B", "#FF6FB5", "#5CE1E6", "#8F88FF", "#CBF281"],
  bloom: ["#5CE1E6", "#CBF281", "#FF6FB5", "#FF8A3D", "#FFD56B"],
};

/**
 * at:   "a|b" boundary, or a section key (then fy = vertical position inside it, 0..1)
 * x:    horizontal centre, fraction of page width
 * size: diameter, fraction of page width (clamped to MIN/MAX_SIZE)
 * dy:   extra vertical shift, fraction of the orb's own size
 */
const ORBS = [
  { at: "landing", fy: 0.5, x: 0.98, size: 0.26, palette: "lagoon" },
  { at: "landing|projects", x: 0.06, size: 0.32, palette: "sunset" },
  { at: "landing|projects", x: 0.52, size: 0.07, palette: "bloom", dy: 0.25 },
  { at: "projects|profile", x: 0.97, size: 0.36, palette: "bloom" },
  { at: "profile|skills", x: 0.02, size: 0.24, palette: "lagoon" },
  { at: "profile|skills", x: 0.74, size: 0.09, palette: "sunset", dy: -0.15 },
  { at: "skills|contact", x: 0.92, size: 0.28, palette: "sunset" },
  { at: "contact", fy: 0.95, x: 0.1, size: 0.16, palette: "bloom" },
];

/**
 * Giant orbs: one per section, alternating right / left, so they form one zig-zag chain
 * from the header to the footer. Each one is as wide as its section's diagonal; the
 * first also covers the header, the last also covers the footer bar.
 */
const GIANTS = [
  { section: "landing", side: "right", palette: "sunset", fromTop: true },
  { section: "projects", side: "left", palette: "lagoon" },
  { section: "profile", side: "right", palette: "bloom" },
  { section: "skills", side: "left", palette: "sunset" },
  { section: "contact", side: "right", palette: "lagoon", toBottom: true },
];
/** Horizontal centre of a giant orb, as a fraction of the page width from its side. */
const GIANT_INSET = 0.02;
/** Giant diameter as a fraction of the section diagonal (1 = exactly the diagonal). */
const GIANT_SCALE = 0.8;
/** Blur in px for giants is capped: huge blur radii are slow to render and add nothing visible. */
const GIANT_MAX_BLUR = 180;

const MIN_SIZE = 140;
const MAX_SIZE = 720;
/** How far each orb melts into the background: blur radius as a fraction of its size. */
const BLUR = 0.16;
/** Orbs are scaled up a bit, since the blur eats their edges. */
const SCALE = 1.25;
const MOBILE_BREAKPOINT = 768;

const transparent = (hex) => `${hex}00`;

function orbBackground([core, inner, middle, ring, outer]) {
  return [
    `radial-gradient(22% 22% at 40% 38%, ${core} 0%, ${transparent(core)} 100%)`,
    `radial-gradient(36% 36% at 46% 44%, ${inner} 0%, ${transparent(inner)} 100%)`,
    `radial-gradient(50% 50% at 50% 50%, ${middle} 0%, ${middle} 40%, ${ring} 66%, ${outer} 82%, ${transparent(outer)} 100%)`,
  ].join(", ");
}

/**
 * Phones / tablets: same colours, but the softness comes from the gradient itself.
 * A CSS blur this large needs hundreds of MB of layer memory at 3x pixel density,
 * enough for mobile browsers to kill the page. Do not add `filter` or blend modes here.
 */
function softOrbBackground([core, inner, middle, ring, outer]) {
  return [
    `radial-gradient(26% 26% at 40% 38%, ${core}B3 0%, ${core}59 50%, ${transparent(core)} 100%)`,
    `radial-gradient(38% 38% at 46% 44%, ${inner}B3 0%, ${inner}59 50%, ${transparent(inner)} 100%)`,
    `radial-gradient(50% 50% at 50% 50%, ${middle} 0%, ${middle}E6 30%, ${ring}B3 55%, ${outer}4D 78%, ${transparent(outer)} 100%)`,
  ].join(", ");
}

function measure(root) {
  const box = root.getBoundingClientRect();
  const sections = {};
  root.querySelectorAll("[data-flow]").forEach((el) => {
    const r = el.getBoundingClientRect();
    sections[el.dataset.flow] = { top: r.top - box.top, bottom: r.bottom - box.top };
  });
  const mobile = window.innerWidth < MOBILE_BREAKPOINT;
  // Also covers tablets and phones in landscape, which are wider than the breakpoint.
  const lite = mobile || window.matchMedia("(pointer: coarse)").matches;
  return { w: box.width, h: box.height, mobile, lite, sections };
}

function placeGiants({ w, h, sections }) {
  return GIANTS.flatMap((g) => {
    const s = sections[g.section];
    if (!s) return [];
    const top = g.fromTop ? 0 : s.top;
    const bottom = g.toBottom ? h : s.bottom;
    const size = Math.hypot(w, bottom - top) * GIANT_SCALE;
    const x = g.side === "right" ? (1 - GIANT_INSET) * w : GIANT_INSET * w;
    const y = (top + bottom) / 2;
    return [{ key: g.section, size, left: x - size / 2, top: y - size / 2, palette: PALETTES[g.palette] }];
  });
}

function placeOrbs({ w, mobile, sections }) {
  return ORBS.flatMap((orb, i) => {
    let y;
    if (orb.at.includes("|")) {
      const below = sections[orb.at.split("|")[1]];
      if (!below) return [];
      y = below.top;
    } else {
      const s = sections[orb.at];
      if (!s) return [];
      y = s.top + (orb.fy ?? 0.5) * (s.bottom - s.top);
    }
    // On phones the text spans the full width: bigger relative size, pushed to the edges, softer.
    const size = Math.min(Math.max(orb.size * w * SCALE * (mobile ? 1.9 : 1), MIN_SIZE), MAX_SIZE);
    const x = mobile ? (orb.x < 0.5 ? orb.x - 0.06 : orb.x + 0.06) * w : orb.x * w;
    y += (orb.dy ?? 0) * size;
    return [{ key: i, size, left: x - size / 2, top: y - size / 2, palette: PALETTES[orb.palette], mobile }];
  });
}

export default function OrbBackground() {
  const ref = useRef(null);
  const [layout, setLayout] = useState(null);

  useLayoutEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return undefined;

    let frame = 0;
    const update = () => setLayout(measure(root));
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    root.querySelectorAll("[data-flow]").forEach((el) => observer.observe(el));
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const ready = layout && layout.w > 0;
  const lite = layout?.lite ?? true;
  const background = lite ? softOrbBackground : orbBackground;
  const giants = ready ? placeGiants(layout) : [];
  const orbs = ready ? placeOrbs(layout) : [];

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#4731D3] dark:bg-[#171043]"
    >
      {/* Giant orbs first, so the smaller ones sit on top of them */}
      {giants.map((g) => (
        <div
          key={g.key}
          className="absolute rounded-full opacity-20 dark:opacity-20"
          style={{
            width: g.size,
            height: g.size,
            left: g.left,
            top: g.top,
            backgroundImage: background(g.palette),
            ...(!lite && { filter: `blur(${Math.min(Math.round(g.size * BLUR), GIANT_MAX_BLUR)}px)` }),
          }}
        />
      ))}
      {orbs.map((o) => (
        <div
          key={o.key}
          className="absolute rounded-full opacity-60 dark:opacity-45"
          style={{
            width: o.size,
            height: o.size,
            left: o.left,
            top: o.top,
            backgroundImage: background(o.palette),
            ...(!lite && { filter: `blur(${Math.round(o.size * BLUR)}px)` }),
            ...(o.mobile && { opacity: 0.4 }),
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={lite ? { backgroundImage: "var(--grain-soft)", opacity: 0.2 } : { backgroundImage: "var(--grain)", mixBlendMode: "overlay" }}
      />
    </div>
  );
}
