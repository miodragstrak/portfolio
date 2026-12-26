import { useEffect, useRef } from "react";

// Coordinates and dot radii in the 330 × 346 viewBox. Zero marks a junction.
const points = [
  [12, 86, 2], [58, 40, 2.7], [136, 17, 1.7], [199, 50, 0],
  [253, 14, 2.3], [316, 63, 2], [294, 137, 3], [328, 186, 0],
  [275, 254, 2.3], [308, 313, 1.6], [238, 320, 2.4], [167, 339, 1.8],
  [96, 306, 2], [56, 323, 2.3], [20, 271, 2], [32, 225, 2.5],
  [76, 158, 0], [35, 128, 1.6], [88, 95, 0], [274, 75, 0],
  [223, 279, 0], [120, 265, 0], [17, 150, 0], [330, 114, 0],
];

const paths = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 0],
  [1, 16], [0, 18, 2], [18, 1], [3, 6, 19, 4], [19, 5], [8, 6],
  [8, 10], [11, 20, 9], [12, 21, 13], [12, 14, 21, 15, 22, 16], [6, 23],
];
const segments = paths.flatMap((path) => path.slice(1).map((end, i) => [path[i], end]));
const clamp = (n) => Math.min(1, Math.max(0, n));
const light = (u) => 1 - u * u * (3 - 2 * u);

function segmentDistance(x, y, [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

function followPointer(svg) {
  const area = svg.closest(".hero-intro");
  const lines = svg.querySelectorAll("line");
  const dots = svg.querySelectorAll("g");
  let target;
  let x = 0, y = 0, strength = 0;
  let frame = 0, last = 0, exitTime = 0, exitStrength = 0;
  let visible = false;

  function draw() {
    const scale = svg.getBoundingClientRect().width / 330;
    if (!scale) return;
    const layoutWidth = document.documentElement.clientWidth;
    const radius = Math.min(182, Math.max(92, 144 * layoutWidth / 930)) / scale;
    let dot = 0;
    const positions = points.map(([px, py, r]) => {
      const distance = Math.hypot(x - px, y - py);
      const u = clamp(distance / radius);
      const pull = distance && u < 1 ? strength * 5 * Math.sin(Math.PI * u) / (scale * distance) : 0;
      const cx = px + (x - px) * pull;
      const cy = py + (y - py) * pull;
      if (r) {
        const node = dots[dot++];
        const glow = strength * light(u);
        node.setAttribute("transform", `translate(${cx} ${cy})`);
        node.firstChild.setAttribute("opacity", 0.12 * glow);
        node.lastChild.setAttribute("opacity", 0.72 + 0.28 * glow);
        node.lastChild.setAttribute("r", r + 0.55 * glow);
      }
      return [cx, cy];
    });

    segments.forEach(([a, b], i) => {
      const line = lines[i];
      const u = clamp(segmentDistance(x, y, points[a], points[b]) / radius);
      const glow = strength * light(u);
      line.setAttribute("x1", positions[a][0]);
      line.setAttribute("y1", positions[a][1]);
      line.setAttribute("x2", positions[b][0]);
      line.setAttribute("y2", positions[b][1]);
      line.setAttribute("stroke-width", 0.72 + (1.07 - 0.72) * glow);
      line.setAttribute("opacity", 0.26 + (0.51 - 0.26) * glow);
    });
  }

  function tick(now) {
    frame = 0;
    const elapsed = now - last;
    if (elapsed < 32) {
      frame = requestAnimationFrame(tick);
      return;
    }
    last = now;
    let settled;
    if (target) {
      const follow = 1 - Math.exp(-elapsed / 57);
      x += (target.x - x) * follow;
      y += (target.y - y) * follow;
      strength += (1 - strength) * follow;
      settled = Math.hypot(target.x - x, target.y - y) < 0.01 && strength > 0.999;
    } else {
      const progress = clamp((now - exitTime) / 260);
      strength = exitStrength * light(progress);
      settled = progress === 1;
    }
    draw();
    if (!settled) frame = requestAnimationFrame(tick);
  }

  function start() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function leave() {
    if (!target) return;
    target = null;
    exitTime = performance.now();
    exitStrength = strength;
    start();
  }

  function reset() {
    cancelAnimationFrame(frame);
    target = null;
    frame = 0;
    if (strength) {
      strength = 0;
      draw();
    }
  }

  function move(event) {
    if (!visible || document.hidden || !document.hasFocus() || !event.isPrimary) return;
    if (event.pointerType === "touch" || event.buttons) return reset();
    if (event.target !== area && !event.target.closest(".hero-portrait")) return leave();

    const rect = svg.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    if (px < 0 || px > rect.width || py < 0 || py > rect.height) return leave();
    target = { x: px * 330 / rect.width, y: py * 346 / rect.height };
    if (!strength) ({ x, y } = target);
    start();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) reset();
  });
  observer.observe(area);
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  area.addEventListener("pointermove", move, options);
  area.addEventListener("pointerleave", leave, options);
  area.addEventListener("pointerdown", reset, options);
  area.addEventListener("pointercancel", reset, options);
  window.addEventListener("blur", reset, options);
  window.addEventListener("resize", reset, options);
  document.addEventListener("visibilitychange", reset, options);
  return () => {
    listeners.abort();
    observer.disconnect();
    reset();
  };
}

export function HeroNetwork() {
  const network = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 860px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let stop;
    function sync() {
      stop?.();
      stop = media.matches ? followPointer(network.current) : null;
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return (
    <svg ref={network} className="hero-network" viewBox="0 0 330 346" aria-hidden="true" focusable="false">
      {segments.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]}
          stroke="currentColor" strokeWidth="0.72" opacity="0.26"
        />
      ))}
      {points.map(([x, y, r]) => r > 0 && (
        <g key={x} transform={`translate(${x} ${y})`} fill="currentColor">
          <circle r={r * 3} opacity="0" />
          <circle r={r} opacity="0.72" />
        </g>
      ))}
    </svg>
  );
}
