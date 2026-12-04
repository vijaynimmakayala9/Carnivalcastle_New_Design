import RoyalPageHero from "@/components/Global/RoyalPageHero";
import { occasions } from "@/data/site";
import { faqs } from "@/data/faqs";
import Link from "next/link";

export default function FAQs() {
  const title = "Frequently Asked Questions";
  let content;
  content = (
    <div className="grid gap-4 lg:grid-cols-2 items-start">
      {occasions.map((o) => (
        <div
          key={o.slug}
          className="royal-faq-group rounded-2xl border border-default-border bg-brand-white p-3 sm:p-4"
        >
          <h2 className="mb-3 font-serif text-2xl font-bold text-royal-purple">
            {o.name}
          </h2>
          <div className="max-w-4xl space-y-3">
            {(faqs[o.slug] || []).map(({ q, a }) => (
              <details
                key={q}
                className="rounded-2xl border border-default-border bg-brand-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer font-bold text-primary-text">
                  {q}
                </summary>
                <p className="mt-3 leading-relaxed text-secondary-text">{a}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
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
