import RoyalPageHero from "@/components/Global/RoyalPageHero";
import { site } from "@/data/site";
import Link from "next/link";

export default function PrivacyPolicy() {
  const title = "Privacy Policy";
  let content;
  content = (
    <div
      className={
        "royal-document mx-auto max-w-4xl rounded-2xl border border-default-border bg-brand-white p-5 sm:p-8 shadow-sm"
      }
    >
      <p className="leading-relaxed">
        The original {title.toLowerCase()} was loaded from the removed backend.
        Its verified text is not included in the supplied source. Please contact
        Carnival Castle for the current policy before making a real booking.
      </p>
      <a
        className="mt-4 inline-block font-bold text-royal-purple underline"
        href={"tel:" + site.phone}
      >
        Contact Carnival Castle
      </a>
    </div>
  );
  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={"mx-auto w-full max-w-7xl px-5 sm:px-8" + " py-6 md:py-9"}
      >
        {content}
      </section>
    </>
  );
}
