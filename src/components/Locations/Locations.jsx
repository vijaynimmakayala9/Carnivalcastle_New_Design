import HomeTheatres from "@/components/Home/HomeTheatres";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import { locations } from "@/data/site";
import { MapPin } from "lucide-react";
import { FestivalAccent } from "@/components/Global/FestivalExperience";

function Branches({ locations }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {locations.map((l) => (
        <article
          key={l.name}
          className={
            "royal-location-ticket rounded-2xl border border-default-border bg-brand-white p-5 shadow-sm"
          }
        >
          <div className="flex justify-between">
            <span className="royal-medallion">
              <MapPin size={22} />
            </span>
            <FestivalAccent />
          </div>
          <h3 className="mt-3 text-lg font-bold">{l.name}</h3>
          <a
            href={l.map}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-bold text-royal-purple underline"
          >
            View location
          </a>
        </article>
      ))}
    </div>
  );
}

export default function Locations() {
  const title = "Private Theatre Locations";
  let content;
  content = (
    <>
      <Branches locations={locations} />
    </>
  );
  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={"mx-auto w-full max-w-7xl px-5 sm:px-8" + " py-6 md:py-9"}
      >
        {content}
      </section>
      <HomeTheatres />
    </>
  );
}
