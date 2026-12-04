import { demo, locations, theaters, occasions } from "../data/site.js";
export const initial = {
  location: "",
  date: "",
  theatre: "",
  slot: "",
  guests: 2,
  occasion: "",
  plan: "Standard",
  extras: {},
  coupon: "",
  mode: "basic",
  status: "",
};
export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function normalize(value = {}) {
  const v = value && typeof value === "object" ? value : {};
  const extras = Object.fromEntries(
    demo.extras
      .map((e) => [
        e.id,
        Math.max(0, Math.min(10, Math.floor(Number(v.extras?.[e.id]) || 0))),
      ])
      .filter(([, q]) => q),
  );
  return {
    ...initial,
    location: locations.some((l) => l.name === v.location) ? v.location : "",
    date:
      typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date)
        ? v.date
        : "",
    theatre: theaters.some((t) => t.slug === v.theatre) ? v.theatre : "",
    slot: demo.slots.includes(v.slot) ? v.slot : "",
    guests: Math.max(1, Math.min(20, Math.floor(Number(v.guests) || 2))),
    occasion: occasions.some((o) => o.slug === v.occasion) ? v.occasion : "",
    plan:
      typeof v.plan === "string" && Object.hasOwn(demo.packages, v.plan)
        ? v.plan
        : "Standard",
    extras,
    coupon: typeof v.coupon === "string" ? v.coupon.slice(0, 30) : "",
    mode: v.mode === "combo" ? "combo" : "basic",
    status: ["success", "fail"].includes(v.status) ? v.status : "",
  };
}
export function reducer(state, action) {
  if (action.type === "reset") return { ...initial };
  if (action.type === "restore") return normalize(action.value);
  if (action.type === "patch")
    return normalize({ ...state, status: "", ...action.value });
  if (action.type === "extra")
    return normalize({
      ...state,
      status: "",
      extras: { ...state.extras, [action.id]: action.quantity },
    });
  return state;
}
export function totals(state) {
  const v = normalize(state);
  const extras = demo.extras.reduce(
    (sum, e) => sum + e.price * (v.extras[e.id] || 0),
    0,
  );
  const base = demo.base;
  const plan = demo.packages[v.plan];
  const guests = Math.max(0, v.guests - 2) * 199;
  const subtotal = base + plan + extras + guests;
  const discount =
    v.coupon.trim().toUpperCase() === demo.coupon
      ? Math.min(demo.discount, subtotal)
      : 0;
  return {
    base,
    plan,
    extras,
    guests,
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
export function validate(state, stage) {
  const v = normalize(state);
  const missing = [];
  if (!v.location) missing.push("location");
  if (
    !v.date ||
    v.date < today() ||
    !Number.isFinite(Date.parse(v.date)) ||
    new Date(v.date + "T00:00:00Z").toISOString().slice(0, 10) !== v.date
  )
    missing.push("valid date");
  if (stage !== "location") {
    if (!v.theatre) missing.push("theatre");
    if (!v.slot) missing.push("time slot");
  }
  if (stage === "complete" && !v.occasion) missing.push("occasion");
  return missing;
}
export const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
