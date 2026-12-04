"use client";
import RoyalBookingProgress from "@/components/Global/RoyalBookingProgress";
import { theaters } from "@/data/site";
import { demo } from "@/data/site";
import { locations } from "@/data/site";
import { today } from "@/lib/booking";
import { totals } from "@/lib/booking";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { money } from "@/lib/booking";
import { useBooking } from "@/context/BookingContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";
import { packages } from "@/data/packages";
import { validate } from "@/lib/booking";
import { FestivalBookingAccent } from "@/components/Global/FestivalExperience";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const flows = {
  basic: [
    ["/booknow", "Venue"],
    ["/bookingdetails", "Theatre & slot"],
    ["/occassions", "Occasion"],
    ["/basicplan", "Package"],
    ["/cakescomponent", "Cake"],
    ["/food", "Food"],
    ["/addonscomponent", "Add-ons"],
    ["/bookingsummary", "Summary"],
    ["/checkout", "Checkout"],
  ],
  combo: [
    ["/comboform", "Venue & theatre"],
    ["/combooccassions", "Occasion"],
    ["/comboplans", "Package"],
    ["/combobooking", "Add-ons"],
    ["/bookingsummary", "Summary"],
    ["/checkout", "Checkout"],
  ],
};

function Option({ selected, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={
        "royal-option rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-royal-purple " +
        (selected
          ? "border-royal-purple bg-light-lavender ring-1 ring-royal-purple"
          : "border-default-border bg-brand-white hover:border-royal-purple")
      }
    >
      {children}
      {selected && (
        <span className="mt-2 block text-xs font-bold text-royal-purple">
          ✓ Selected
        </span>
      )}
    </button>
  );
}

function Theatre({ state, patch }) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-secondary-text">
        Theatre-to-branch assignments and availability are not verified. All
        choices here are demonstration options.
      </p>
      <label className="block space-y-2 font-semibold">
        Theatre
        <select
          value={state.theatre}
          className={
            "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
          }
          onChange={(e) => patch({ theatre: e.target.value, slot: "" })}
        >
          <option value="">Choose theatre</option>
          {theaters.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend className="mb-3 font-semibold">Demo time slot</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {demo.slots.map((slot) => (
            <Option
              key={slot}
              selected={state.slot === slot}
              onClick={() => patch({ slot })}
            >
              {slot}
            </Option>
          ))}
        </div>
      </fieldset>
      <label className="block space-y-2 font-semibold">
        Guests (demo limit 20)
        <input
          type="number"
          min="1"
          max="20"
          value={state.guests}
          onChange={(e) => patch({ guests: e.target.value })}
          className={
            "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
          }
        />
      </label>
    </div>
  );
}

function Venue({ state, patch, includeTheatre = false }) {
  return (
    <div className="space-y-5">
      <label className="block space-y-2 font-semibold">
        Location
        <select
          className={
            "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
          }
          value={state.location}
          onChange={(e) => patch({ location: e.target.value, slot: "" })}
        >
          <option value="">Choose a location</option>
          {locations.map((l) => (
            <option key={l.name}>{l.name}</option>
          ))}
        </select>
      </label>
      <label className="block space-y-2 font-semibold">
        Celebration date
        <input
          type="date"
          min={today()}
          className={
            "w-full rounded-xl border border-secondary-text/60 bg-brand-white px-4 py-3 text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple"
          }
          value={state.date}
          onChange={(e) => patch({ date: e.target.value, slot: "" })}
        />
      </label>
      {includeTheatre && <Theatre state={state} patch={patch} />}
    </div>
  );
}

function Price({ state }) {
  const t = totals(state);
  return (
    <aside
      className={
        "royal-booking-panel rounded-2xl border border-default-border bg-brand-white p-4 sm:p-5 shadow-sm" +
        " royal-summary h-fit lg:sticky lg:top-32"
      }
    >
      <h2 className="flex items-center justify-between gap-2 font-serif text-2xl font-bold">
        Demo estimate
        <FestivalAccent />
      </h2>
      <dl className="mt-4 space-y-3 text-sm">
        {[
          ["Theatre", t.base],
          ["Package", t.plan],
          ["Extra guests", t.guests],
          ["Add-ons", t.extras],
          ["Discount", -t.discount],
        ].map(([l, v]) => (
          <div key={l} className="flex justify-between gap-3">
            <dt>{l}</dt>
            <dd>{money(v)}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t border-default-border pt-4 text-lg font-bold">
          <dt>Total</dt>
          <dd>{money(t.total)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-secondary-text">
        Illustrative prices only. Not an actual offer or reservation.
      </p>
    </aside>
  );
}

export default function ComboForm({ selectedTheatre } = {}) {
  const stage = "comboform";
  const { state, dispatch, ready } = useBooking();
  const router = useRouter();
  const [error, setError] = useState("");
  const [outcome, setOutcome] = useState("success");
  const [busy, setBusy] = useState(false);
  const combo =
    stage.startsWith("combo") ||
    (![
      "booknow",
      "bookingdetails",
      "occassions",
      "basicplan",
      "cakescomponent",
      "food",
      "addonscomponent",
      "addons",
    ].includes(stage) &&
      state.mode === "combo");
  const flow = flows[combo ? "combo" : "basic"];
  const path = "/" + stage;
  const idx = flow.findIndex(([p]) => p === path);
  const title =
    stage === "booknow"
      ? "Choose your venue"
      : stage === "bookingdetails"
        ? "Choose your theatre & slot"
        : stage === "comboform"
          ? "Combo booking · venue & theatre"
          : stage === "combobooking"
            ? "Personalise your combo"
            : stage === "addons"
              ? "Cakes & celebration extras"
              : flow[idx]?.[1] || "Booking preview";
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    const requestedPlan = params.get("plan");
    const selected = params.get("theatre") || selectedTheatre;
    const values = {};
    if (
      [
        "booknow",
        "bookingdetails",
        "occassions",
        "basicplan",
        "cakescomponent",
        "food",
        "addonscomponent",
      ].includes(stage) &&
      state.mode !== "basic"
    )
      values.mode = "basic";
    if (stage.startsWith("combo") && state.mode !== "combo")
      values.mode = "combo";
    if (
      requestedPlan &&
      Object.hasOwn(demo.packages, requestedPlan) &&
      state.plan !== requestedPlan
    )
      values.plan = requestedPlan;
    if (
      selected &&
      theaters.some((t) => t.slug === selected) &&
      state.theatre !== selected
    )
      values.theatre = selected;
    if (Object.keys(values).length) dispatch({ type: "patch", value: values });
  }, [stage, ready, selectedTheatre, dispatch]);
  function patch(value) {
    dispatch({ type: "patch", value });
    setError("");
  }
  function next() {
    let missing = [];
    if (stage === "booknow") missing = validate(state, "location");
    if (stage === "bookingdetails" || stage === "comboform")
      missing = validate(state, "theatre");
    if (
      [
        "occassions",
        "combooccassions",
        "basicplan",
        "comboplans",
        "cakescomponent",
        "food",
        "addonscomponent",
        "combobooking",
      ].includes(stage)
    ) {
      missing = validate(state, "theatre");
      if (!state.occasion) missing.push("occasion");
    }
    if (stage === "bookingsummary" || stage === "checkout")
      missing = validate(state, "complete");
    if (missing.length) {
      setError("Please choose " + missing.join(", ") + ".");
      return;
    }
    if (stage === "checkout") return;
    router.push(flow[idx + 1]?.[0] || "/booknow");
  }
  if (!ready)
    return (
      <div
        className={"mx-auto w-full max-w-7xl px-5 sm:px-8" + " py-20"}
        role="status"
      >
        Loading booking preview…
      </div>
    );
  let body;
  body = <Venue state={state} patch={patch} includeTheatre />;
  return (
    <section
      data-no-motion
      className={"mx-auto w-full max-w-7xl px-5 sm:px-8" + " py-5 md:py-8"}
    >
      <FestivalBookingAccent />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl font-bold">{title}</h1>
        <Link
          href={combo ? "/booknow" : "/comboform"}
          className="font-bold text-royal-purple underline"
        >
          {combo ? "Basic booking" : "Combo booking"}
        </Link>
      </div>
      <p className="mb-6 rounded-xl border border-gold-border bg-light-lavender p-4 text-sm">
        Frontend demonstration only — no live availability, real prices,
        reservations or payments.
      </p>
      {idx >= 0 && <RoyalBookingProgress flow={flow} index={idx} />}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div
          className={
            "royal-booking-panel rounded-2xl border border-default-border bg-brand-white p-4 sm:p-5 shadow-sm" +
            " space-y-6"
          }
        >
          {body}
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-royal-purple bg-light-lavender p-3 font-semibold"
            >
              {error}{" "}
              <Link
                href={combo ? "/comboform" : "/booknow"}
                className="underline"
              >
                Return to venue selection
              </Link>
            </p>
          )}
          <div className="flex flex-wrap justify-between gap-3 border-t border-default-border pt-5">
            <Link
              className={
                "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-royal-purple text-white-text hover:bg-deep-purple"
              }
              href={idx > 0 ? flow[idx - 1][0] : "/packages"}
            >
              <ArrowLeft size={16} /> Back
            </Link>
            {stage === "addons" ? (
              <Link
                className={
                  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
                }
                href="/booknow"
              >
                Start booking
              </Link>
            ) : (
              stage !== "checkout" && (
                <button
                  className={
                    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
                  }
                  type="button"
                  onClick={next}
                >
                  Continue
                </button>
              )
            )}
          </div>
        </div>
        <Price state={state} />
      </div>
    </section>
  );
}
