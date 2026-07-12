import { Sparkles, ArrowRight } from "lucide-react";

export default function DemoBadge({ subscription }) {
  if (
    !subscription ||
    subscription.planName !== "Free Demo" ||
    subscription.status !== "active"
  ) {
    return null;
  }

  const end = new Date(subscription.endDate);
  const now = new Date();

  const diff = end - now;

  const days = Math.max(
    0,
    Math.ceil(diff / (1000 * 60 * 60 * 24))
  );

  return (
//    <div className="fixed top-5 -left-14 -rotate-45 z-999">
//   <div
//     className="
//       bg-gradient-to-r
//       from-[#ff5f57]
//       via-[#ff4d4f]
//       to-[#e53935]
//       px-14
//       py-1.5
//       shadow-2xl
//       border
//       border-dashed
//       border-red-300
//       flex flex-col place-items-center justify-center gap-1
//     "
//   >
    
//     <span className="text-[11px] font-semibold text-white tracking-wide">
//       FREE DEMO
//     </span>
//        <span className="text-[11px] font-semibold text-white tracking-wide">
//       {days}-Days Left
//     </span>
//   </div>
// </div>
<div className="fixed top-6 -right-[65px] rotate-45 z-[9999]">
  <div
    className="
      w-56
      bg-gradient-to-r
      from-[#EF4444]
      via-[#DC2626]
      to-[#B91C1C]
      shadow-[0_10px_30px_rgba(0,0,0,0.35)]
      border-y
      border-white/20
      py-2
      text-center
    "
  >
    <div className="text-[11px] font-bold tracking-[3px] text-white uppercase">
      FREE DEMO
    </div>

    <div className="text-[10px] text-red-100 mt-0.5">
      ⏳ {days} Days Left
    </div>
  </div>
</div>
  );
}