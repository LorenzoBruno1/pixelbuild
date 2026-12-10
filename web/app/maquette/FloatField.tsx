"use client";
import { useEffect, useRef } from "react";

// Where each sphere floats (% of the stage) and how near it is: 0 far and small, 1 close, large and out of focus.
// The first six sit at mid depth, in focus: they are "the build" that lines up now and then.
const SPOTS: [x: number, y: number, z: number][] = [
  [20, 34, 0.5], [80, 30, 0.52], [13, 66, 0.48], [87, 64, 0.5], [30, 82, 0.46], [71, 84, 0.5],
  [5, 24, 1], [95, 86, 0.95], [97, 22, 0.8], [4, 90, 0.78],
  [34, 16, 0.14], [66, 14, 0.1], [50, 92, 0.16], [24, 54, 0.08], [77, 50, 0.12], [58, 6, 0.2], [42, 6, 0.05],
];

/**
 * Mock-up P: the shop's items float in the dark at different depths, like a photograph with a shallow focus. Those in
 * the middle distance are sharp; the near ones are large and blurred, the far ones small and dim. The whole field
 * shifts with the pointer, nearer spheres more than far ones. Every few seconds the six sharp ones glide into a line
 * under the search, a finished build, then drift apart again. It keeps floating, without lining up, while the search is used.
 */
export function FloatField({ items }: { items: number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const orbs = [...el.querySelectorAll<HTMLElement>(".p-orb")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = orbs.map((_, i) => ({ x: 0, y: 0, s: 1, b: 0, o: 0, init: false, seed: i * 2.39 }));
    let raf = 0, px = 0, py = 0, tx = 0, ty = 0, seen = true, last = performance.now();
    const t0 = performance.now();
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; };
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const t = (now - t0) / 1000, W = el.clientWidth, H = el.clientHeight, small = W < 700;
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      // The line-up: 3.4 s out of every 11, unless the search is in use.
      const busy = !!el.parentElement?.querySelector("input:focus");
      const phase = (t + 4) % 11, lined = !still && !busy && phase > 7.2 && phase < 10.6;
      el.classList.toggle("lined", lined);
      orbs.forEach((o, i) => {
        const [sx, sy, z] = SPOTS[i % SPOTS.length], st = state[i];
        const base = (small ? 0.62 : 1) * (38 + z * z * 250 + z * 60);
        let x = (sx / 100) * W + Math.sin(t * 0.21 + st.seed) * (10 + z * 26) + px * (z - 0.25) * -120;
        let y = (sy / 100) * H + Math.cos(t * 0.17 + st.seed * 1.7) * (8 + z * 20) + py * (z - 0.25) * -90;
        let size = base, blur = Math.abs(z - 0.5) * (z > 0.5 ? 26 : 9), op = z < 0.3 ? 0.38 + z : z > 0.7 ? 0.8 : 1;
        if (i < 6 && lined) { const gap = small ? 54 : 96; size = small ? 46 : 78; x = W / 2 + (i - 2.5) * gap; y = H * (small ? 0.84 : 0.8); blur = 0; op = 1; }
        else if (lined) op *= 0.45;
        // Eased by elapsed time, so the glide lasts the same on a slow screen.
        const k = st.init ? 1 - Math.exp(-dt * (i < 6 ? 3.4 : 5)) : 1;
        st.x += (x - st.x) * k; st.y += (y - st.y) * k; st.s += (size - st.s) * k; st.b += (blur - st.b) * k; st.o += (op - st.o) * k; st.init = true;
        o.style.transform = `translate3d(${(st.x - st.s / 2).toFixed(1)}px, ${(st.y - st.s / 2).toFixed(1)}px, 0)`;
        o.style.width = o.style.height = `${st.s.toFixed(1)}px`;
        o.style.filter = st.b > 0.3 ? `blur(${st.b.toFixed(1)}px)` : "";
        o.style.opacity = st.o.toFixed(2);
        o.style.zIndex = String(Math.round(z * 10));
      });
      el.classList.add("on");
      if (seen && !still) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame); }); io.observe(el);
    const ro = new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(frame); }); ro.observe(el);
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);
  return (
    <div ref={ref} className="p-field" aria-hidden>
      {items.map((id) => (
        // eslint-disable-next-line @next/next/no-img-element
        <span key={id} className="p-orb orb"><img src={`/items-hd/${id}.webp`} alt="" width={256} height={256} /></span>
      ))}
      <span className="p-line" />
    </div>
  );
}
