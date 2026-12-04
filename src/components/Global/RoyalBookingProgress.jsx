import {
  MapPin,
  Clapperboard,
  PartyPopper,
  Gift,
  Cake,
  Utensils,
  Sparkles,
  ClipboardList,
  Wallet,
  Check,
} from "lucide-react";
const icons = {
  Venue: MapPin,
  "Venue & theatre": MapPin,
  "Theatre & slot": Clapperboard,
  Occasion: PartyPopper,
  Package: Gift,
  Cake,
  Food: Utensils,
  "Add-ons": Sparkles,
  Summary: ClipboardList,
  Checkout: Wallet,
};
export default function RoyalBookingProgress({ flow, index }) {
  return (
    <nav
      aria-label="Booking progress"
      className="royal-journey mb-4 rounded-2xl border border-gold-border/50 bg-brand-white p-3 sm:p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2 text-xs font-bold text-royal-purple">
        <span>YOUR CELEBRATION JOURNEY</span>
        <span>
          Step {index + 1} / {flow.length}
        </span>
      </div>
      <div className="mb-3 h-1 overflow-hidden rounded-full bg-light-lavender">
        <div
          className="h-full rounded-full bg-luxury-gold motion-safe:transition-all"
          style={{ width: `${((index + 1) / flow.length) * 100}%` }}
        />
      </div>
      <ol className="flex flex-wrap gap-2 sm:gap-3">
        {flow.map(([url, label], i) => {
          const Icon = i < index ? Check : icons[label] || Sparkles;
          return (
            <li
              key={url}
              aria-current={i === index ? "step" : undefined}
              className={`royal-journey-step flex min-w-0 flex-1 basis-[88px] flex-col items-center gap-1 rounded-xl border p-2 text-center text-[11px] font-semibold ${i === index ? "border-gold-border bg-deep-purple text-white" : i < index ? "border-gold-border/50 bg-[#fff8e3] text-deep-purple" : "border-default-border bg-light-lavender text-secondary-text"}`}
            >
              <span
                className={`grid size-8 place-items-center rounded-full ${i === index ? "bg-luxury-gold text-deep-purple" : "bg-white text-royal-purple"}`}
              >
                <Icon size={17} />
              </span>
              <span>
                {i + 1}. {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
