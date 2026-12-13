import React, { useEffect, useRef } from "react";

/*
  A quiet dot grid behind a section. Everywhere it is barely there; around the
  pointer it brightens in the logo colours, so moving the mouse "discovers" it.
  On touch screens (no hover) the light drifts slowly by itself instead.
*/
export default function DotField({ className = "", rest = "70% 40%" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) { el.dataset.drift = reduce ? "off" : "on"; return; }
    let raf = 0, x = 0, y = 0;
    const set = () => { raf = 0; el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`); el.style.setProperty("--spot", "1"); };
    const move = (e) => {
      const r = host.getBoundingClientRect();
      x = e.clientX - r.left; y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(set);
    };
    const leave = () => el.style.setProperty("--spot", "0");
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);

  const [rx, ry] = rest.split(" ");
  return (
    <div ref={ref} aria-hidden="true" className={`g1-dotfield pointer-events-none absolute inset-0 ${className}`} style={{ "--mx": rx, "--my": ry }}>
      <div className="g1-dotfield-base absolute inset-0" />
      <div className="g1-dotfield-lit absolute inset-0" />
    </div>
  );
}
