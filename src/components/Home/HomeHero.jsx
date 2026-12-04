import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  ArrowRight,
  Crown,
  Sparkles,
  Phone,
  Clapperboard,
  PartyPopper,
  Heart,
  Film,
  MapPin,
} from "lucide-react";

import { MagneticButton, MouseParallax } from "@/components/Global/Animations";

import {
  FestivalCTAIcon,
  FestivalHeroGreeting,
  FestivalBadge,
  FestivalStripe,
} from "@/components/Global/FestivalExperience";

/* =========================================
   CELEBRATION HIGHLIGHTS
========================================= */

const highlights = [
  {
    icon: Clapperboard,
    title: "Private Theatres",
    description: "Your own special space",
  },
  {
    icon: PartyPopper,
    title: "Custom Celebrations",
    description: "Made just for you",
  },
  {
    icon: Heart,
    title: "Beautiful Memories",
    description: "Moments to treasure",
  },
];

/* =========================================
   ROYAL CINEMATIC HERO
========================================= */

export default function HomeHero() {
  return (
    <MouseParallax home>
      <section
        aria-labelledby="home-hero-heading"
        className="
          relative isolate overflow-hidden
          bg-[#26083F] text-white
        "
      >
        {/* =====================================
            ROYAL BACKGROUND DECORATIONS
        ===================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 -z-10 overflow-hidden
          "
        >
          {/* Deep royal gradient */}

          <div
            className="
              absolute inset-0
              bg-linear-to-br
              from-[#510A68]
              via-[#35094B]
              to-[#190529]
            "
          />

          {/* Purple ambient glow */}

          <div
            className="
              absolute -left-32 -top-32
              size-[500px] rounded-full
              bg-[#A34BCD]/15 blur-[120px]
            "
          />

          {/* Gold ambient glow behind video */}

          <div
            className="
              absolute -right-28 top-1/4
              size-[500px] rounded-full
              bg-[#D7B64B]/10 blur-[120px]
            "
          />

          {/* Subtle golden dotted pattern */}

          <div
            className="absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #EBD58A 0.8px, transparent 0.8px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Large royal arch patterns */}

          <div
            className="
              absolute -bottom-40 -right-20
              h-[650px] w-[500px]
              rounded-t-full
              border border-light-gold/10
            "
          />

          <div
            className="
              absolute -bottom-40 -right-10
              h-[610px] w-[420px]
              rounded-t-full
              border border-light-gold/10
            "
          />

          <div
            className="
              absolute -bottom-40 right-0
              h-[570px] w-[340px]
              rounded-t-full
              border border-light-gold/5
            "
          />

          {/* Left circular decorative rings */}

          <div
            className="
              absolute -bottom-48 -left-48
              size-[500px] rounded-full
              border border-light-gold/10
            "
          />

          <div
            className="
              absolute -bottom-40 -left-40
              size-[440px] rounded-full
              border border-light-gold/5
            "
          />
        </div>

        {/* =====================================
            MAIN HERO CONTAINER
        ===================================== */}

        <div
          className="
            relative mx-auto flex w-full
            max-w-7xl flex-col justify-center

            px-4 py-5
            sm:px-6 sm:py-7
            lg:px-8 lg:py-8

            lg:min-h-[calc(100svh_-_8rem)]
          "
        >
          <div
            className="
              grid min-w-0 items-center
              gap-5 sm:gap-7

              lg:grid-cols-[1fr_1fr]
              lg:gap-10 xl:gap-14
            "
          >
            {/* =================================
                LEFT HERO CONTENT
            ================================= */}

            <div
              className="
                order-2 min-w-0
                text-center

                lg:order-1 lg:text-left
              "
            >
              {/* Existing festival greeting */}

              <FestivalHeroGreeting />

              {/* Royal brand identification */}

              <div
                className="
                  mb-3 flex items-center
                  justify-center gap-2

                  lg:justify-start
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    h-px w-7
                    bg-linear-to-r
                    from-transparent to-light-gold/80

                    sm:w-10
                  "
                />

                <Crown
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-light-gold"
                />

                <p
                  className="
                    text-[9px] font-bold
                    uppercase tracking-[0.2em]
                    text-light-gold

                    sm:text-[11px]
                  "
                >
                  Carnival Castle · Hyderabad
                </p>

                <span
                  aria-hidden="true"
                  className="
                    h-px w-7
                    bg-linear-to-l
                    from-transparent to-light-gold/80

                    sm:w-10
                  "
                />
              </div>

              {/* =================================
                  PREMIUM LOCATION LABEL
              ================================= */}

              <div
                className="
                  mb-3 inline-flex items-center
                  gap-1.5 rounded-full

                  border border-light-gold/30
                  bg-white/5 px-3 py-1.5

                  text-[10px] font-medium
                  text-light-gold

                  backdrop-blur-sm
                  sm:text-xs
                "
              >
                <MapPin size={13} strokeWidth={1.7} aria-hidden="true" />
                Private celebration experiences
              </div>

              {/* =================================
                  MAIN CINEMATIC HEADING
              ================================= */}

              <h1
                id="home-hero-heading"
                className="
                  font-serif font-bold
                  leading-[1.08] tracking-tight
                  text-white

                  text-[clamp(2rem,7vw,3.25rem)]

                  sm:text-[3.25rem]

                  lg:text-[clamp(2.75rem,4.5vw,4.125rem)]
                "
              >
                Make your special day a
                <span
                  className="
                    mt-1 block italic

                    bg-linear-to-r
                    from-[#C9A34B]
                    via-[#FFF0B5]
                    to-[#D7B64B]

                    bg-clip-text text-transparent
                  "
                >
                  royal celebration.
                </span>
              </h1>

              {/* Golden diamond separator */}

              <div
                aria-hidden="true"
                className="
                  my-3 flex items-center
                  justify-center gap-2

                  sm:my-4
                  lg:justify-start
                "
              >
                <span
                  className="
                    h-px w-10
                    bg-linear-to-r
                    from-transparent to-light-gold/70

                    lg:from-light-gold/70
                    sm:w-14
                  "
                />

                <span
                  className="
                    size-1.5 rotate-45
                    bg-light-gold/70
                  "
                />

                <Sparkles
                  size={17}
                  strokeWidth={1.5}
                  className="text-light-gold"
                />

                <span
                  className="
                    size-1.5 rotate-45
                    bg-light-gold/70
                  "
                />

                <span
                  className="
                    h-px w-10
                    bg-linear-to-l
                    from-transparent to-light-gold/70

                    sm:w-14
                  "
                />
              </div>

              {/* =================================
                  HERO DESCRIPTION
              ================================= */}

              <p
                className="
                  mx-auto max-w-xl
                  text-sm leading-relaxed
                  text-white/80

                  sm:text-base sm:leading-relaxed

                  lg:mx-0 lg:text-lg
                "
              >
                Discover private theatre experiences in Hyderabad for birthdays,
                anniversaries, proposals and more. Personalise your celebration
                with beautiful decorations, cake and entertainment.
              </p>

              {/* =================================
                  PREMIUM HERO ACTIONS
              ================================= */}

              <div
                className="
                  mt-5 grid grid-cols-2 gap-2.5

                  sm:flex sm:flex-wrap
                  sm:justify-center sm:gap-3

                  lg:mt-7 lg:justify-start
                "
              >
                {/* Golden booking button */}

                <Link
                  href="/booknow"
                  className="
                    group relative isolate
                    inline-flex min-h-12 min-w-0
                    items-center justify-center
                    overflow-hidden rounded-full

                    border border-[#B58B32]

                    bg-linear-to-r
                    from-[#D7B64B]
                    via-[#F5E4A5]
                    to-[#D7B64B]

                    px-3 py-3
                    text-sm font-extrabold
                    text-deep-purple

                    shadow-[0_5px_25px_rgba(215,182,75,0.25)]

                    transition-shadow duration-300

                    hover:shadow-[0_8px_35px_rgba(215,182,75,0.45)]

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-light-gold

                    sm:min-w-44 sm:px-6
                  "
                >
                  {/* Metallic moving shine */}

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      -left-full top-0 -z-10

                      h-full w-1/2 -skew-x-12

                      bg-linear-to-r
                      from-transparent
                      via-white/50
                      to-transparent

                      transition-[left]
                      duration-1000

                      group-hover:left-[150%]

                      motion-reduce:hidden
                    "
                  />

                  <MagneticButton>
                    <span
                      className="
                        inline-flex items-center
                        justify-center gap-2
                      "
                    >
                      <FestivalCTAIcon />
                      Book Now
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </MagneticButton>
                </Link>

                {/* Call booking button */}

                <a
                  href="tel:+918341428342"
                  className="
                    group inline-flex min-h-12
                    min-w-0 items-center
                    justify-center gap-2

                    rounded-full
                    border border-light-gold/60

                    bg-white/5 px-3 py-3

                    text-sm font-bold
                    text-light-gold

                    backdrop-blur-sm

                    transition-colors duration-300

                    hover:border-light-gold
                    hover:bg-white/10

                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-light-gold

                    sm:min-w-44 sm:px-6
                  "
                >
                  <Phone
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      shrink-0 transition-transform
                      duration-300

                      motion-safe:group-hover:rotate-12
                    "
                  />
                  Call to book
                </a>
              </div>

              {/* Secondary exploration link */}

              <div
                className="
                  mt-3 flex justify-center
                  lg:justify-start
                "
              >
                <Link
                  href="/locations"
                  className="
                    group inline-flex items-center
                    gap-2 py-1 text-xs font-medium
                    text-white/75

                    transition-colors
                    hover:text-light-gold

                    focus-visible:outline-2
                    focus-visible:outline-light-gold

                    sm:text-sm
                  "
                >
                  Explore our decorated theatres
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="
                      text-light-gold
                      transition-transform duration-300

                      motion-safe:group-hover:translate-x-1
                    "
                  />
                </Link>
              </div>
            </div>

            {/* =================================
                RIGHT ROYAL CINEMA FRAME
            ================================= */}

            <div
              className="
                relative order-1 min-w-0

                lg:order-2
              "
            >
              {/* =================================
                  TOP CROWN ORNAMENT
              ================================= */}

              <div
                aria-hidden="true"
                className="
                  mb-2 flex items-center
                  justify-center gap-3

                  sm:mb-3
                "
              >
                <span
                  className="
                    h-px flex-1
                    bg-linear-to-r
                    from-transparent
                    to-light-gold/60
                  "
                />

                <span
                  className="
                    size-1.5 rotate-45
                    border border-light-gold/70
                  "
                />

                <Crown
                  size={26}
                  strokeWidth={1.4}
                  className="text-light-gold"
                />

                <span
                  className="
                    size-1.5 rotate-45
                    border border-light-gold/70
                  "
                />

                <span
                  className="
                    h-px flex-1
                    bg-linear-to-l
                    from-transparent
                    to-light-gold/60
                  "
                />
              </div>

              {/* =================================
                  DECORATIVE OUTER FRAME
              ================================= */}

              <div className="relative">
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -inset-1.5 rounded-[20px]

                    border border-light-gold/20

                    sm:-inset-2
                    sm:rounded-[32px]
                  "
                />

                {/* Metallic gold outer frame */}

                <div
                  className="
                    relative isolate
                    overflow-hidden rounded-2xl

                    bg-linear-to-br
                    from-[#997036]
                    via-[#FFF0BC]
                    to-[#D7B64B]

                    p-[3px]

                    shadow-[0_15px_50px_rgba(0,0,0,0.35)]

                    sm:rounded-3xl sm:p-[4px]
                  "
                >
                  {/* Deep purple inner frame */}

                  <div
                    className="
                      overflow-hidden rounded-[13px]
                      bg-[#190529] p-[3px]

                      sm:rounded-[20px] sm:p-[4px]
                    "
                  >
                    {/* =================================
                        CINEMATIC VIDEO — 16:9
                    ================================= */}

                    <div
                      className="
                        relative isolate aspect-video
                        w-full overflow-hidden

                        rounded-[10px] bg-black

                        sm:rounded-2xl
                      "
                    >
                      <video
                        src="https://api.carnivalcastle.com/uploads/videos/1796214739801-158690783.mp4"
                        poster="/images/a2.webp"
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        preload="metadata"
                        aria-label="Birthday and anniversary private theatre celebrations at Carnival Castle Hyderabad"
                        className="
                          absolute inset-0
                          h-full w-full

                          object-cover object-center
                        "
                      >
                        Your browser does not support video playback.
                      </video>

                      {/* Festival badge */}

                      <div
                        className="
                          pointer-events-none absolute
                          left-2 top-2 z-20

                          sm:left-3 sm:top-3
                        "
                      >
                        <FestivalBadge />
                      </div>

                      {/* Cinema label */}

                      <div
                        aria-hidden="true"
                        className="
                          pointer-events-none absolute
                          right-2 top-2 z-20

                          inline-flex items-center
                          gap-1.5 rounded-full

                          border border-white/20
                          bg-black/40 px-2 py-1

                          backdrop-blur-md

                          sm:right-3 sm:top-3
                        "
                      >
                        <Film
                          size={12}
                          strokeWidth={1.6}
                          className="text-light-gold"
                        />

                        <span
                          className="
                            text-[8px] font-semibold
                            uppercase tracking-wider
                            text-white

                            sm:text-[10px]
                          "
                        >
                          Celebration film
                        </span>
                      </div>

                      {/* Decorative inner border */}

                      <div
                        aria-hidden="true"
                        className="
                          pointer-events-none absolute
                          inset-x-1.5 top-1.5 bottom-12

                          rounded-t-lg border
                          border-b-0 border-light-gold/25

                          sm:inset-x-2 sm:top-2
                        "
                      />
                    </div>

                    {/* =================================
                        CINEMA FRAME CAPTION
                    ================================= */}

                    <div
                      className="
                        flex items-center
                        justify-between gap-2

                        px-2 py-2

                        sm:px-3 sm:py-3
                      "
                    >
                      <div
                        className="
                          flex min-w-0
                          items-center gap-2
                        "
                      >
                        <div
                          className="
                            grid size-8 shrink-0
                            place-items-center rounded-lg

                            border border-light-gold/30
                            bg-light-gold/10

                            text-light-gold

                            sm:size-10
                          "
                        >
                          <Clapperboard
                            size={19}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0">
                          <p
                            className="
                              text-[8px] font-bold
                              uppercase tracking-[0.13em]
                              text-light-gold

                              sm:text-[10px]
                            "
                          >
                            Carnival Castle presents
                          </p>

                          <p
                            className="
                              mt-0.5 font-serif
                              text-sm font-bold
                              leading-tight text-white

                              sm:text-lg
                            "
                          >
                            The Royal Experience
                          </p>
                        </div>
                      </div>

                      {/* Decorative cinema medallion */}

                      <div
                        aria-hidden="true"
                        className="
                          grid size-8 shrink-0
                          place-items-center rounded-full

                          border border-light-gold/50
                          bg-white/5 text-light-gold

                          sm:size-10
                        "
                      >
                        <Crown size={18} strokeWidth={1.4} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================
                  MEDIA FOOTER ORNAMENT
              ================================= */}

              <div
                aria-hidden="true"
                className="
                  mt-3 flex items-center
                  justify-center gap-2

                  sm:mt-4
                "
              >
                <span
                  className="
                    h-px w-6 bg-light-gold/40
                    sm:w-10
                  "
                />

                <Sparkles
                  size={13}
                  strokeWidth={1.5}
                  className="text-light-gold"
                />

                <p
                  className="
                    text-[8px] font-bold
                    uppercase tracking-[0.15em]
                    text-light-gold/80

                    sm:text-[10px]
                  "
                >
                  Real moments · Beautiful memories
                </p>

                <Sparkles
                  size={13}
                  strokeWidth={1.5}
                  className="text-light-gold"
                />

                <span
                  className="
                    h-px w-6 bg-light-gold/40
                    sm:w-10
                  "
                />
              </div>
            </div>
          </div>

          {/* =====================================
              HERO CELEBRATION HIGHLIGHTS
          ===================================== */}

          <div
            className="
              mt-5 border-t
              border-light-gold/15 pt-4

              sm:mt-6 sm:pt-5
              lg:mt-8
            "
          >
            <div
              className="
                grid grid-cols-3
                gap-2 sm:gap-3 lg:gap-4
              "
            >
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="
                      group relative isolate
                      flex min-w-0 flex-col
                      items-center justify-center

                      gap-2 overflow-hidden
                      rounded-xl

                      border border-light-gold/20
                      bg-white/[0.035]

                      px-1.5 py-3
                      text-center

                      transition-colors duration-300

                      hover:border-light-gold/60
                      hover:bg-white/[0.07]

                      sm:px-3
                      lg:flex-row lg:justify-start
                      lg:gap-3 lg:p-4 lg:text-left
                    "
                  >
                    {/* Golden feature icon */}

                    <div
                      className="
                        relative grid size-9 shrink-0
                        place-items-center rounded-full

                        border border-light-gold/50
                        bg-light-gold/10
                        text-light-gold

                        sm:size-11 lg:size-12
                      "
                    >
                      <Icon
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="
                          size-[18px] sm:size-5 lg:size-6

                          transition-transform
                          duration-300

                          motion-safe:group-hover:scale-110
                        "
                      />
                    </div>

                    <div className="min-w-0">
                      <h2
                        className="
                          font-serif text-xs
                          font-bold leading-snug
                          text-white

                          sm:text-base lg:text-lg
                        "
                      >
                        {item.title}
                      </h2>

                      <p
                        className="
                          mt-0.5 hidden
                          text-xs text-white/60

                          sm:block
                        "
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* Small decorative sparkle */}

                    <Sparkles
                      size={13}
                      aria-hidden="true"
                      className="
                        absolute right-2 top-2
                        hidden text-light-gold/35

                        lg:block
                      "
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* =====================================
            GOLDEN FESTIVAL BOTTOM STRIPE
        ===================================== */}

        <FestivalStripe />
      </section>
    </MouseParallax>
  );
}
