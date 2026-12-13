export default function HeroTrustStrip() {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
      <div className="inline-flex items-center gap-1.5">
        <span className="inline-flex items-center rounded-md bg-[#0057B8] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
          GCash
        </span>
        <span className="inline-flex items-center rounded-md bg-[#006B3F] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
          Maya
        </span>
        <span className="inline-flex items-center rounded-md bg-gradient-to-r from-[#0057B8] to-[#003E9E] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          Messenger
        </span>
      </div>

      <span className="text-xs font-medium text-slate-600 sm:text-sm">
        Gawa sa Pampanga • Para sa local delivery
      </span>
    </div>
  );
}
