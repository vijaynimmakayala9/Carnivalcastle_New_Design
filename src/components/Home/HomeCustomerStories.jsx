import Link from "next/link";
import { FestivalSection } from "@/components/Global/FestivalExperience";
import { FestivalAccent } from "@/components/Global/FestivalExperience";

function Section({ title, kicker, children, alternate = false }) {
  return (
    <FestivalSection alternate={alternate}>
      <div className={"mx-auto w-full max-w-7xl px-5 sm:px-8"}>
        <div className="mb-8 max-w-3xl">
          {kicker && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-royal-purple">
              {kicker}
            </p>
          )}
          <h2 className="flex items-center gap-3 font-serif text-3xl font-bold text-primary-text md:text-4xl">
            <FestivalAccent />
            {title}
          </h2>
        </div>
        {children}
      </div>
    </FestivalSection>
  );
}

export default function HomeCustomerStories() {
  return (
    <Section title="Customer stories">
      <p className="mb-5 text-secondary-text">
        Explore celebration videos from the supplied media. Live review data is
        not connected in this preview.
      </p>
      <Link
        href="/reviews"
        className={
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
        }
      >
        Explore stories
      </Link>
    </Section>
  );
}
