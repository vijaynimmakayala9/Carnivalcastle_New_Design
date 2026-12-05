import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Cake,
  Film,
  Gift,
  MapPin,
  PartyPopper,
  Phone,
  Sparkles,
  Utensils,
  Check,
  ChevronDown,
  MessageCircle,
  CalendarDays,
} from "lucide-react";
import { MouseParallax } from "@/components/Global/Animations";
import {
  FestivalHeroGreeting,
  FestivalSection,
  FestivalAccent,
} from "@/components/Global/FestivalExperience";
import { site, locations, occasions } from "@/data/site";
import { serviceItems, serviceFAQs } from "./servicesData";
const icons = {
  screening: Film,
  photography: Camera,
  "food-beverages": Utensils,
  celebrations: PartyPopper,
  cakes: Cake,
  bouquets: Gift,
};
const cardColors = {
  screening: "from-deep-purple to-royal-purple",
  photography: "from-[#38234c] to-[#81587b]",
  "food-beverages": "from-[#5a3025] to-[#92593b]",
  celebrations: "from-royal-purple to-[#95557c]",
  cakes: "from-[#672b51] to-[#b2677f]",
  bouquets: "from-[#37344d] to-[#5d6c5c]",
};
export default function OurServices() {
  return (
    <>
      <MouseParallax>
        <div className="mx-auto grid max-w-7xl items-center gap-3 px-5 py-4 sm:px-8 md:py-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-sm text-light-lavender"
            >
              <Link
                href="/"
                className="underline-offset-4 hover:underline focus-visible:outline-2"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span
                aria-current="page"
                className="font-semibold text-light-gold"
              >
                Our Services
              </span>
            </nav>
            <FestivalHeroGreeting />
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-light-gold">
              <Sparkles size={16} aria-hidden="true" /> Carnival Castle ·
              Hyderabad
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-white-text sm:text-5xl lg:text-6xl">
              Private theatre &amp; celebration{" "}
              <span className="text-light-gold">services in Hyderabad</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-light-lavender sm:text-lg">
              From a private screening to photography, delicious refreshments
              and personalised celebrations, discover the services that can
              bring your special moments together.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-luxury-gold px-5 py-3 font-bold text-deep-purple hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
              >
                Plan your experience{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#service-list"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-light-gold/70 px-5 py-3 font-semibold text-light-gold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore services <ChevronDown size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-light-lavender">
              <span className="inline-flex items-center gap-2">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="text-light-gold"
                />{" "}
                Hyderabad locations
              </span>
              <span className="inline-flex items-center gap-2">
                <Gift
                  size={16}
                  aria-hidden="true"
                  className="text-light-gold"
                />{" "}
                Personalised occasions
              </span>
            </div>
          </div>
          <div className="royal-feature-frame relative aspect-[4/3] overflow-hidden rounded-3xl border border-light-gold/40 shadow-2xl">
            <Image
              src="/images/a2.webp"
              alt="Carnival Castle private theatre with red seats and celebration decorations"
              fill
              preload
              sizes="(max-width: 1023px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-deep-purple/95 to-transparent p-5 pt-12 sm:p-7 sm:pt-16">
              <p className="font-serif text-xl font-bold text-white-text sm:text-2xl">
                Your moments. Your castle.
              </p>
              <p className="mt-1 text-sm text-light-gold">
                Explore, personalise and celebrate.
              </p>
            </div>
          </div>
        </div>
      </MouseParallax>
      <FestivalSection>
        <div
          id="service-list"
          className="mx-auto max-w-7xl scroll-mt-56 px-5 sm:px-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-purple">
            Discover our offerings
          </p>
          <h2
            data-scroll-reveal="up"
            className="mt-3 flex items-center gap-3 font-serif text-3xl font-bold text-deep-purple sm:text-4xl"
          >
            <FestivalAccent /> Everything for your celebration
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-secondary-text">
            Explore the options below and tell us what you would like to
            include. Services, availability and pricing are confirmed with the
            team for your chosen theatre and date.
          </p>
          <nav
            aria-label="Jump to a service"
            className="mt-4 flex flex-wrap gap-2"
          >
            {serviceItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full border border-default-border bg-brand-white px-3.5 py-2 text-sm font-semibold text-royal-purple hover:border-royal-purple hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((item, index) => {
              const Icon = icons[item.id];
              return (
                <article
                  data-scroll-reveal="up"
                  key={item.id}
                  id={item.id}
                  aria-labelledby={`${item.id}-title`}
                  className="royal-service-card group flex scroll-mt-56 flex-col overflow-hidden rounded-3xl border border-default-border bg-brand-white shadow-sm transition-shadow hover:shadow-xl motion-reduce:transition-none"
                >
                  <div
                    className={`relative aspect-[16/10] overflow-hidden bg-linear-to-br ${cardColors[item.id]}`}
                  >
                    {item.image ? (
                      <>
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-deep-purple/85 via-transparent to-deep-purple/20" />
                      </>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 grid place-items-center text-light-gold"
                      >
                        <div className="absolute size-44 rounded-full border border-light-gold/25" />
                        <div className="absolute size-32 rotate-12 rounded-3xl border border-light-gold/30" />
                        <Icon size={66} strokeWidth={1.25} />
                      </div>
                    )}
                    <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-xl border border-white/30 bg-deep-purple/85 text-light-gold">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-deep-purple/85 px-3 py-1 text-xs font-semibold text-light-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-wider text-white-text">
                      {item.category}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <h3
                      id={`${item.id}-title`}
                      className="font-serif text-2xl font-bold text-deep-purple"
                    >
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                      {item.description}
                    </p>
                    <ul className="my-5 space-y-2 border-t border-default-border pt-4 text-sm text-primary-text">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check
                            size={17}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-royal-purple"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="mt-auto flex min-h-11 items-center justify-between gap-2 rounded-xl bg-light-lavender px-4 py-3 text-sm font-bold text-royal-purple transition-colors hover:bg-royal-purple hover:text-white-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
                    >
                      {item.action}
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </FestivalSection>
      <FestivalSection alternate>
        <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 sm:px-8 lg:grid-cols-2">
          <div className="royal-feature-frame relative aspect-[4/3] overflow-hidden rounded-3xl border border-default-border shadow-lg">
            <Image
              src="/images/m1.webp"
              alt="Birthday celebration with family and balloon decorations"
              fill
              sizes="(max-width: 1023px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-purple">
              Every occasion deserves its moment
            </p>
            <h2
              data-scroll-reveal="up"
              className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-4xl"
            >
              One private space, many ways to celebrate
            </h2>
            <p className="mt-4 leading-relaxed text-secondary-text">
              Find a setting for your celebration and choose the services that
              matter most to you, from a cake-cutting moment to a private
              screening or photography arrangements.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {occasions.map((occasion) => (
                <Link
                  key={occasion.slug}
                  href={`/occasions/${occasion.slug}`}
                  className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-default-border bg-brand-white px-4 py-3 text-sm font-semibold text-royal-purple hover:border-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  {occasion.name}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link
              href="/packages"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-royal-purple px-5 py-3 font-bold text-white-text hover:bg-deep-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
            >
              Explore packages <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </FestivalSection>
      <FestivalSection>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2
            data-scroll-reveal="up"
            className="font-serif text-3xl font-bold text-deep-purple sm:text-4xl"
          >
            Plan your experience in three steps
          </h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Choose your occasion",
                "Tell us the celebration, date and group size.",
                PartyPopper,
              ],
              [
                "02",
                "Personalise your services",
                "Discuss your theatre, screening, photography, food and add-ons.",
                Sparkles,
              ],
              [
                "03",
                "Confirm your arrangements",
                "Check availability, inclusions and pricing with the team before booking.",
                CalendarDays,
              ],
            ].map(([number, title, description, Icon]) => (
              <li
                key={number}
                className="rounded-2xl border border-default-border bg-brand-white p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-royal-purple text-light-gold">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-3xl font-bold text-royal-purple/30">
                    {number}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-deep-purple">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                  {description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-3xl border border-default-border bg-light-lavender p-3 sm:p-4">
            <h2
              data-scroll-reveal="up"
              className="font-serif text-2xl font-bold text-deep-purple sm:text-3xl"
            >
              Explore our Hyderabad locations
            </h2>
            <p className="mt-2 text-secondary-text">
              Choose a convenient branch and confirm your preferred services.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {locations.map((location) => (
                <a
                  key={location.name}
                  href={location.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-default-border bg-brand-white p-4 font-semibold text-deep-purple hover:border-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  <MapPin
                    className="shrink-0 text-royal-purple"
                    size={20}
                    aria-hidden="true"
                  />
                  <span>{location.name}</span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
            <Link
              href="/locations"
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-royal-purple underline underline-offset-4"
            >
              View theatre locations <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </FestivalSection>
      <FestivalSection alternate>
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-purple">
            Helpful information
          </p>
          <h2
            data-scroll-reveal="up"
            className="mt-3 font-serif text-3xl font-bold text-deep-purple sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {serviceFAQs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-default-border bg-brand-white"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 font-semibold text-deep-purple focus-visible:outline-2 focus-visible:outline-royal-purple [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-royal-purple transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="border-t border-default-border px-5 py-4 leading-relaxed text-secondary-text">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
          <Link
            href="/faqs"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-royal-purple underline underline-offset-4"
          >
            See more FAQs <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </FestivalSection>
      <section
        aria-labelledby="services-cta"
        className="bg-deep-purple px-5 py-6 text-white-text sm:px-8 md:py-8"
      >
        <div data-scroll-reveal="up" className="mx-auto max-w-4xl text-center">
          <Sparkles
            className="mx-auto mb-4 text-light-gold"
            size={30}
            aria-hidden="true"
          />
          <h2
            id="services-cta"
            className="font-serif text-3xl font-bold sm:text-4xl"
          >
            Make your next celebration yours
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-light-lavender">
            Let us know your preferred date, location and services so we can
            help you plan your special occasion.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link
              href="/enquiry"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-luxury-gold px-5 py-3 font-bold text-deep-purple hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-gold"
            >
              Enquire now <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-light-gold px-5 py-3 font-semibold text-light-gold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Phone size={17} aria-hidden="true" />
              Call us
            </a>
            <a
              href={site.whatsapp}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-light-gold px-5 py-3 font-semibold text-light-gold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
