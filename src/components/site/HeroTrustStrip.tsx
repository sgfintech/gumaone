export default function HeroTrustStrip() {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
      <div className="inline-flex items-center gap-1.5">
        <span className="inline-flex items-center rounded-md bg-[#007DFE] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
          GCash
        </span>
        <span className="inline-flex items-center rounded-md bg-[#01B463] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
          Maya
        </span>
        <span className="inline-flex items-center rounded-md bg-gradient-to-r from-[#00B2FF] to-[#006AFF] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          Messenger
        </span>
      </div>

      <span className="text-xs font-medium text-slate-600 sm:text-sm">
        Built in Pampanga • GumaKart &amp; BayanGo live today
      </span>
    </div>
  );
}
