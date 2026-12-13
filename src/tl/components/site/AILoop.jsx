import { useEffect, useId, useState } from "react";
import { BadgeCheck, Bike, MessageSquareText, PackageSearch, PenLine } from "lucide-react";

/*
  A simulated AI loop for the seller homepage.

  The reference is a dark pricing card with a glowing, dotted green intelligence orb. This is
  an original GUMA OS take: a wireframe globe with a moving dot field, scan band, soft
  particles and a status card that cycles through the order the merchant just watched happen.
  Everything is CSS and inline SVG; the panel is decorative, and the copy says it is simulated.
*/

const STEP_MS = 2800;

const TASKS = [
  {
    key: "chat",
    label: "Binabasa ang chat ni Angela",
    detail: "2x Wintermelon Milk Tea · Balibago",
    Icon: MessageSquareText,
  },
  {
    key: "pay",
    label: "Nima-match ang bayad",
    detail: "₱280.00 · GCash · Ref •••• 8921",
    Icon: BadgeCheck,
  },
  {
    key: "rider",
    label: "Nagbo-book ng rider",
    detail: "BayanGo · 6 minuto ang layo",
    Icon: Bike,
  },
  {
    key: "draft",
    label: "Nagdodraft ng follow-up",
    detail: "Sa Taglish · hinihintay ang approval mo",
    Icon: PenLine,
  },
  {
    key: "stock",
    label: "Nagbabantay sa stock",
    detail: "Wintermelon syrup · 3 araw na lang",
    Icon: PackageSearch,
  },
];

const AI_CSS = `
@keyframes ail-spin { to { transform: rotate(360deg); } }
@keyframes ail-spin-rev { to { transform: rotate(-360deg); } }
@keyframes ail-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@keyframes ail-pulse { 0%, 100% { opacity: .5; transform: scale(.98); } 50% { opacity: .9; transform: scale(1.04); } }
@keyframes ail-scan { 0% { transform: translateY(-118px); opacity: 0; } 18% { opacity: .8; } 82% { opacity: .4; } 100% { transform: translateY(118px); opacity: 0; } }
@keyframes ail-particle { 0%, 100% { opacity: .25; transform: translateY(0); } 50% { opacity: .9; transform: translateY(-10px); } }
@keyframes ail-status { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
@keyframes ail-blink { 0%, 80%, 100% { opacity: .2; } 40% { opacity: 1; } }
.ail-orb { animation: ail-float 7s ease-in-out infinite; }
.ail-spin { transform-box: view-box; transform-origin: 50% 50%; animation: ail-spin 28s linear infinite; }
.ail-spin-rev { transform-box: view-box; transform-origin: 50% 50%; animation: ail-spin-rev 38s linear infinite; }
.ail-scan { transform-box: view-box; transform-origin: 50% 50%; animation: ail-scan 5.6s ease-in-out infinite; }
.ail-particle { transform-box: fill-box; transform-origin: center; animation: ail-particle 5s ease-in-out infinite; }
.ail-status { animation: ail-status .35s ease-out both; }
.ail-ring { animation: ail-spin 36s linear infinite; }
.ail-dot { animation: ail-blink 1.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .ail-orb, .ail-spin, .ail-spin-rev, .ail-scan, .ail-particle, .ail-status, .ail-ring, .ail-dot { animation: none; }
}
`;

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReduce(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduce;
}

function Globe() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-body`} cx="34%" cy="26%" r="76%">
          <stop offset="0%" stopColor="#D8FFC4" stopOpacity="0.96" />
          <stop offset="14%" stopColor="#6CF0B3" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#1D8C65" />
          <stop offset="72%" stopColor="#0B3E33" />
          <stop offset="100%" stopColor="#041B18" />
        </radialGradient>
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.38" />
          <stop offset="70%" stopColor="#34D399" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}-dots`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="1.1" fill="#C8FFA8" opacity="0.58" />
        </pattern>
        <clipPath id={`${uid}-clip`}>
          <circle cx="200" cy="200" r="142" />
        </clipPath>
        <linearGradient id={`${uid}-scan`} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#6EE7B7" stopOpacity="0" />
          <stop offset="0.5" stopColor="#B9FF9E" stopOpacity="0.55" />
          <stop offset="1" stopColor="#6EE7B7" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="190" fill={`url(#${uid}-glow)`} />
      <circle cx="200" cy="200" r="150" fill="#08241F" stroke="#3F9E78" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="142" fill={`url(#${uid}-body)`} />

      <g clipPath={`url(#${uid}-clip)`}>
        <g className="ail-spin">
          <rect x="58" y="58" width="284" height="284" fill={`url(#${uid}-dots)`} />
        </g>
        <g fill="none" stroke="#B9F5A5" strokeOpacity="0.22" strokeWidth="1.2">
          <ellipse cx="200" cy="200" rx="142" ry="34" />
          <ellipse cx="200" cy="200" rx="142" ry="72" />
          <ellipse cx="200" cy="200" rx="142" ry="108" />
          <ellipse cx="200" cy="200" rx="34" ry="142" />
          <ellipse cx="200" cy="200" rx="72" ry="142" />
          <ellipse cx="200" cy="200" rx="108" ry="142" />
        </g>
        <g className="ail-scan">
          <rect x="58" y="188" width="284" height="24" fill={`url(#${uid}-scan)`} />
          <line x1="58" y1="200" x2="342" y2="200" stroke="#D8FFC6" strokeOpacity="0.6" strokeWidth="1.2" />
        </g>
      </g>

      <circle cx="200" cy="200" r="142" fill="none" stroke="#C7FFB2" strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx="158" cy="146" rx="48" ry="32" fill="#FFFFFF" opacity="0.14" />
      <circle cx="147" cy="134" r="5" fill="#FFFFFF" opacity="0.55" />

      <g className="ail-spin-rev" fill="none" stroke="#8CF2C0" strokeOpacity="0.22">
        <ellipse cx="200" cy="200" rx="180" ry="58" strokeDasharray="2 9" transform="rotate(-22 200 200)" />
        <ellipse cx="200" cy="200" rx="170" ry="52" strokeDasharray="2 9" transform="rotate(32 200 200)" />
      </g>

      {[
        [70, 104, 1.4, 0],
        [326, 132, 1, 0.6],
        [86, 284, 0.8, 1.2],
        [318, 292, 1.4, 0.3],
        [206, 44, 0.9, 0.8],
        [196, 354, 1.1, 1.5],
        [356, 214, 0.8, 0.9],
      ].map(([cx, cy, r, delay]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="#C8FFA8"
          className="ail-particle"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </svg>
  );
}

export default function AILoop({ className = "" }) {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((value) => (value + 1) % TASKS.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const task = TASKS[active];
  const TaskIcon = task.Icon;

  return (
    <div className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-[#061321] text-white shadow-[0_30px_80px_-44px_rgba(0,0,0,0.9)] ${className}`}>
      <style>{AI_CSS}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,231,183,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          transform: "perspective(340px) rotateX(58deg)",
          transformOrigin: "bottom",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_42%,rgba(16,185,129,0.2),transparent_72%)]" />

      <div className="relative flex h-full min-h-[520px] flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <img src="/logos/guma-os-mark-dark.svg" alt="" className="size-5 shrink-0" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/65">GUMA OS</span>
            <span className="truncate rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.1em] text-emerald-300">
              AI sa loop
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-emerald-300/80">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-1.5 animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            Live
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-3">
          <div className="ail-orb relative aspect-square w-[84%] max-w-[338px]">
            <span className="ail-pulse pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.4),rgba(52,211,153,0.08)_55%,transparent_72%)] blur-2xl" aria-hidden="true" />
            <span className="ail-ring pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-emerald-300/15" aria-hidden="true" />
            <span className="pointer-events-none absolute inset-[11%] rounded-full border border-emerald-300/10" aria-hidden="true" />
            <Globe />
          </div>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-[#071C2A]/85 p-3.5 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-300/80" aria-hidden="true" />
              <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-emerald-300/80">Nag-iisip ang Guma OS</p>
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <span className="ail-dot size-0.5 rounded-full bg-emerald-300" />
                <span className="ail-dot size-0.5 rounded-full bg-emerald-300" style={{ animationDelay: "0.16s" }} />
                <span className="ail-dot size-0.5 rounded-full bg-emerald-300" style={{ animationDelay: "0.32s" }} />
              </span>
            </div>
            <span className="text-[7px] font-semibold uppercase tracking-[0.12em] text-white/30">Simulated</span>
          </div>

          <div key={task.key} className="ail-status mt-2.5 flex min-w-0 items-start gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-300/15">
              <TaskIcon size={15} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-white">{task.label}</p>
              <p className="mt-0.5 truncate text-[10px] text-white/45">{task.detail}</p>
            </div>
          </div>

          <div className="mt-2.5 flex gap-1" aria-hidden="true">
            {TASKS.map((item, index) => (
              <span
                key={item.key}
                className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${index === active ? "bg-emerald-300" : "bg-white/10"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
