"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Mail,
  Instagram,
  Youtube,
  Facebook,
  ChevronDown,
  ChevronRight,
  Home,
  Film,
  Ticket,
  CalendarDays,
  Sparkles,
  Info,
  Images,
  PartyPopper,
  Gift,
  Layers,
  BookOpen,
  CircleHelp,
  ShieldCheck,
  UserRound,
  Star,
  Check,
  SlidersHorizontal,
  Palette,
} from "lucide-react";
import { festivalConfig, festivalThemes } from "@/data/festivalThemes";
import { site } from "@/data/site";
import { useFestival } from "@/context/FestivalContext";
import { FestivalStripe } from "./FestivalExperience";
import { FestivalTrim } from "./FestivalArtwork";
import { FestivalIcon } from "./FestivalDecorations";
import { FaWhatsapp } from "react-icons/fa";

const mainLinks = [
  ["Home", "/", Home],
  ["About Us", "/about", Info],
  ["Gallery", "/gallery", Images],
  ["Decorated Theatres", "/locations", Film],
  ["Occasions", "/occasions", PartyPopper],
  ["Our Services", "/services", Sparkles],
  ["Addons", "/addons", Gift],
  ["Packages", "/packages", Layers],
  ["Blogs", "/blogs", BookOpen],
  ["FAQs", "/faqs", CircleHelp],
  ["Enquiry", "/enquiry", Mail],
];
const moreLinks = [
  ["Refund Policy", "/refund-policy", ShieldCheck],
  ["My Bookings", "/profile", UserRound],
  ["Reviews", "/reviews", Star],
  ["Terms & Conditions", "/terms", ShieldCheck],
  ["Privacy Policy", "/privacy-policy", ShieldCheck],
];
const bottomLinks = [
  ["Home", "/", Home],
  ["Theatres", "/locations", Film],
  ["Book Now", "/booknow", Ticket],
  ["Gallery", "/gallery", Images],
];
const bookingPaths = [
  "/booknow",
  "/bookingdetails",
  "/basicplan",
  "/occassions",
  "/cakescomponent",
  "/addonscomponent",
  "/food",
  "/bookingsummary",
  "/checkout",
  "/comboform",
  "/combooccassions",
  "/comboplans",
  "/combobooking",
  "/payment-success",
  "/payment-processing",
  "/payment-fail",
];
const socialLinks = [
  ["Instagram", site.instagram, Instagram],
  ["YouTube", "https://www.youtube.com/@Carnival_Castle", Youtube],
  [
    "Facebook",
    "https://www.facebook.com/carnivalcastlehyderabad?_rdr",
    Facebook,
  ],
];

export default function Header() {
  const path = usePathname() || "/";
  const { preview, setPreview, active, theme, festive, effects, setEffects } =
    useFestival();
  const [showHeader, setShowHeader] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panel, setPanel] = useState("menu");
  const moreRef = useRef(null);
  const moreButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  const isActive = (href) => {
    if (href === "/") return path === "/";
    if (href === "/locations")
      return path === href || path.startsWith("/theaters/");
    if (href === "/occasions")
      return path === href || path.startsWith("/occasions/");
    if (href === "/booknow") return bookingPaths.includes(path);
    return path === href || path.startsWith(`${href}/`);
  };
  const isMoreActive = moreLinks.some(([, href]) => isActive(href));
  const bottomMoreActive = !bottomLinks.some(([, href]) => isActive(href));
  const navigationColors = {
    "--nav-dark": theme.navigation.dark,
    "--nav-mid": theme.navigation.mid,
    "--nav-accent": theme.navigation.accent,
  };

  function openPanel(nextPanel, event) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = event.currentTarget;
    setShowHeader(true);
    setMoreOpen(false);
    setPanel(nextPanel);
    dialog.showModal();
    setDrawerOpen(true);
    closeRef.current?.focus();
  }
  function closePanel() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  // Hide the top header on downward scrolling; reveal on upward scrolling.
  useEffect(() => {
    setShowHeader(true);
    let lastY = Math.max(0, window.scrollY);
    let frame = null;

    function handleScroll() {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastY;

        if (currentY <= 50 || drawerOpen || moreOpen) {
          setShowHeader(true);
          lastY = currentY;
        } else if (delta > 8) {
          setShowHeader(false);
          lastY = currentY;
        } else if (delta < -8) {
          setShowHeader(true);
          lastY = currentY;
        }
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [path, drawerOpen, moreOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    function outside(event) {
      if (!moreRef.current?.contains(event.target)) setMoreOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [moreOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const body = document.body;
    const wasLocked = body.classList.contains("overflow-hidden");
    body.classList.add("overflow-hidden");
    return () => {
      if (!wasLocked) body.classList.remove("overflow-hidden");
    };
  }, [drawerOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    function onResize(event) {
      if (event.matches && dialogRef.current?.open && panel === "menu")
        dialogRef.current.close();
      if (!event.matches) setMoreOpen(false);
    }
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, [panel]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b border-default-border bg-brand-white shadow-sm transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
          showHeader || drawerOpen || moreOpen
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
        data-festival-theme={active}
        style={navigationColors}
        onFocusCapture={() => setShowHeader(true)}
      >
        {/* Desktop: original logo spans the two navigation rows. */}
        <div className="mx-auto hidden max-w-[1920px] grid-cols-[minmax(180px,18%)_minmax(0,1fr)] 2xl:grid-cols-[minmax(180px,22%)_minmax(0,1fr)] items-stretch xl:grid">
          <Link
            href="/"
            aria-label="Carnival Castle home"
            className="flex items-center justify-center px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-royal-purple xl:row-span-2"
          >
            <Image
              src="/images/logo.webp"
              width={142}
              height={142}
              alt="Carnival Castle"
              className="size-32 object-contain 2xl:size-36"
            />
          </Link>
          <div
            data-header-row="contact"
            className="relative isolate flex items-center justify-between gap-4 overflow-hidden rounded-bl-[32px] bg-royal-purple bg-linear-to-r from-[var(--nav-dark)] to-[var(--nav-mid)] px-6 py-3 text-xs text-white-text 2xl:px-8 2xl:text-sm"
          >
            {festive && <FestivalTrim compact />}
            <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 2xl:gap-x-7">
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <MapPin size={17} className="text-luxury-gold" />
                Hyderabad
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <Mail size={17} className="text-luxury-gold" />
                Enquiry
              </Link>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <Phone size={17} className="text-luxury-gold" />
                +91 83414 28342
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <FaWhatsapp size={17} className="text-luxury-gold" />
                WhatsApp
              </a>
            </div>
            <div className="relative flex shrink-0 gap-2">
              {socialLinks.map(([label, href, Icon]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-lg transition-colors hover:text-light-gold focus-visible:outline-2 focus-visible:outline-light-gold"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <nav
            data-header-row="navigation"
            aria-label="Main navigation"
            className="flex min-w-0 items-center justify-between gap-3 px-4 py-3 2xl:gap-5 2xl:px-7"
          >
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-1 2xl:gap-x-3">
              {mainLinks.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  onClick={() => setMoreOpen(false)}
                  className={`group relative whitespace-nowrap rounded-sm px-1 py-3 text-[13px] font-semibold transition-colors hover:text-royal-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple ${isActive(href) ? "text-royal-purple" : "text-primary-text"}`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-1 bottom-1 h-0.5 origin-center rounded-full bg-[var(--nav-accent)] transition-transform motion-reduce:transition-none ${isActive(href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              ))}
              <div
                ref={moreRef}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setMoreOpen(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && moreOpen) {
                    event.preventDefault();
                    setMoreOpen(false);
                    moreButtonRef.current?.focus();
                  }
                }}
              >
                <button
                  ref={moreButtonRef}
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls="desktop-more-navigation"
                  onClick={() => setMoreOpen((value) => !value)}
                  className={`flex cursor-pointer items-center gap-1 rounded-sm px-1 py-3 text-[13px] font-semibold hover:text-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple ${isMoreActive || moreOpen ? "text-royal-purple" : "text-primary-text"}`}
                >
                  More{" "}
                  <ChevronDown
                    size={17}
                    className={`transition-transform motion-reduce:transition-none ${moreOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id="desktop-more-navigation"
                  hidden={!moreOpen}
                  className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-default-border bg-brand-white p-2 shadow-xl"
                >
                  <div className="mb-2 h-1 rounded-full bg-linear-to-r from-royal-purple via-luxury-gold to-royal-purple" />
                  {moreLinks.map(([label, href, Icon]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMoreOpen(false)}
                      aria-current={isActive(href) ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-royal-purple ${isActive(href) ? "bg-light-lavender text-royal-purple" : "text-primary-text"}`}
                    >
                      <Icon size={18} className="shrink-0 text-royal-purple" />
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/booknow"
              onClick={() => setMoreOpen(false)}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-luxury-gold px-4 py-3 text-xs font-bold uppercase text-deep-purple shadow-sm transition-colors hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple sm:text-sm 2xl:px-6"
            >
              Book Now
            </Link>
          </nav>
        </div>

        {/* Mobile: compact app bar instead of a second full navigation row. */}
        <div className="flex min-w-0 items-center gap-2 px-3 pb-2 pt-[max(8px,env(safe-area-inset-top))] xl:hidden sm:px-5">
          <button
            type="button"
            aria-label="Open navigation sidebar"
            aria-haspopup="dialog"
            aria-controls="navigation-drawer"
            aria-expanded={drawerOpen && panel === "menu"}
            onClick={(event) => openPanel("menu", event)}
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-default-border text-royal-purple hover:bg-light-lavender focus-visible:outline-2 focus-visible:outline-royal-purple"
          >
            <Menu size={24} />
          </button>
          <Link
            href="/"
            aria-label="Carnival Castle home"
            className="flex min-w-0 flex-1 items-center gap-2 rounded focus-visible:outline-2 focus-visible:outline-royal-purple"
          >
            <Image
              src="/images/logo.webp"
              width={52}
              height={52}
              alt=""
              className="size-11 shrink-0 object-contain sm:size-14"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-deep-purple sm:text-lg">
                Carnival Castle
              </p>
              <p className="flex items-center gap-1 text-[11px] text-secondary-text">
                <MapPin size={12} /> Hyderabad
              </p>
            </div>
          </Link>
          {festivalConfig.allowPreview ? (
            <button
              type="button"
              aria-label={`Festival themes, current theme ${theme.label}`}
              aria-haspopup="dialog"
              aria-controls="navigation-drawer"
              onClick={(event) => openPanel("festival", event)}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-gold-border bg-light-gold/25 px-2.5 text-xs font-bold text-deep-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
            >
              <FestivalIcon
                motif={theme.motif}
                className="size-5 text-royal-purple"
              />
              <span className="hidden min-[375px]:inline">Themes</span>
            </button>
          ) : (
            <a
              href={site.whatsapp}
              aria-label="WhatsApp"
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-light-lavender text-green-700"
            >
              <FaWhatsapp size={22} />
            </a>
          )}
        </div>

        {/* A small greeting ribbon is enough; the theme picker lives in a dialog. */}
        <div
          className={`relative isolate flex items-center justify-between gap-2 overflow-hidden px-3 py-1.5 sm:px-6 ${festive ? "bg-linear-to-r from-[var(--nav-dark)] to-[var(--nav-mid)] text-white-text" : "bg-light-surface text-royal-purple"}`}
        >
          {festive && <FestivalTrim compact />}
          <p className="relative flex min-w-0 items-center gap-2 text-xs font-semibold sm:text-sm">
            <FestivalIcon motif={theme.motif} className="size-5 shrink-0" />
            <span>{theme.message}</span>
          </p>
          <div className="relative hidden shrink-0 items-center gap-3 xl:flex">
            {festivalConfig.allowPreview && (
              <button
                type="button"
                aria-haspopup="dialog"
                aria-controls="navigation-drawer"
                onClick={(event) => openPanel("festival", event)}
                className="inline-flex items-center gap-2 rounded-lg border border-gold-border px-3 py-1.5 text-sm font-semibold hover:bg-luxury-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Palette size={16} />
                {theme.label}
                <ChevronDown size={15} />
              </button>
            )}
            <button
              type="button"
              aria-pressed={effects}
              onClick={() => setEffects(!effects)}
              className="rounded-lg border border-gold-border px-3 py-1.5 text-sm font-medium hover:bg-luxury-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Effects {effects ? "ON" : "OFF"}
            </button>
          </div>
        </div>
        <FestivalStripe />
      </header>

      {/* Fixed bottom navigation for phones and tablets, including safe-area insets. */}
      <nav
        aria-label="Mobile bottom navigation"
        style={navigationColors}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-default-border bg-brand-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgba(38,8,63,0.10)] backdrop-blur-md xl:hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[var(--nav-accent)] to-transparent"
        />
        <div className="mx-auto grid h-[76px] max-w-xl grid-cols-5 items-center">
          {bottomLinks.map(([label, href, Icon]) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`relative flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[10px] font-semibold leading-tight focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-royal-purple sm:text-xs ${isActive(href) || href === "/booknow" ? "text-royal-purple" : "text-secondary-text"}`}
            >
              <span
                className={`relative grid shrink-0 place-items-center rounded-2xl ${href === "/booknow" ? "size-11 bg-luxury-gold text-deep-purple shadow-sm ring-2 ring-[var(--nav-accent)]" : `h-8 w-11 ${isActive(href) ? "bg-light-lavender" : ""}`}`}
              >
                <Icon
                  size={href === "/booknow" ? 23 : 21}
                  strokeWidth={isActive(href) ? 2.4 : 1.8}
                />
                {isActive(href) && href !== "/booknow" && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 h-0.5 w-5 rounded-full bg-[var(--nav-accent)]"
                  />
                )}
              </span>
              <span className="whitespace-nowrap">{label}</span>
            </Link>
          ))}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="navigation-drawer"
            aria-expanded={drawerOpen && panel === "menu"}
            onClick={(event) => openPanel("menu", event)}
            className={`flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-royal-purple sm:text-xs ${bottomMoreActive ? "text-royal-purple" : "text-secondary-text"}`}
          >
            <span
              className={`grid h-8 w-11 place-items-center rounded-2xl ${bottomMoreActive ? "bg-light-lavender" : ""}`}
            >
              <Menu size={22} />
            </span>
            Menu
          </button>
        </div>
      </nav>

      {/* Native modal dialog: focus containment, Escape, inert background, and sidebar layout. */}
      <dialog
        style={navigationColors}
        ref={dialogRef}
        id="navigation-drawer"
        aria-labelledby="navigation-drawer-title"
        onClose={() => {
          setDrawerOpen(false);
          const trigger = triggerRef.current;
          if (trigger?.isConnected && trigger.getClientRects().length)
            trigger.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePanel();
        }}
        className="fixed inset-y-0 left-0 m-0 translate-x-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:starting:-translate-x-full xl:motion-safe:starting:translate-x-0 h-dvh max-h-none w-[min(92vw,400px)] max-w-none overflow-y-auto overscroll-contain border-r border-default-border bg-brand-white p-0 text-primary-text shadow-2xl backdrop:bg-deep-purple/55 backdrop:backdrop-blur-sm xl:inset-0 xl:m-auto xl:h-fit xl:max-h-[85dvh] xl:w-[720px] xl:rounded-3xl xl:border"
      >
        <div className="flex min-h-full flex-col">
          <div className="relative isolate overflow-hidden bg-linear-to-br from-[var(--nav-dark)] to-[var(--nav-mid)] px-5 pb-6 pt-[max(20px,env(safe-area-inset-top))] text-white-text">
            {festive && <FestivalTrim compact />}
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo.webp"
                  width={60}
                  height={60}
                  alt=""
                  className="size-12 rounded-xl bg-brand-white p-1 object-contain"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-light-gold">
                    CARNIVAL CASTLE
                  </p>
                  <h2
                    id="navigation-drawer-title"
                    className="text-xl font-bold"
                  >
                    {panel === "menu" ? "Explore" : "Festival themes"}
                  </h2>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close panel"
                onClick={closePanel}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white-text/30 hover:bg-white-text/15 focus-visible:outline-2 focus-visible:outline-light-gold"
              >
                <X size={23} />
              </button>
            </div>
            <p className="relative mt-4 text-sm leading-relaxed text-light-gold">
              {panel === "menu"
                ? theme.message
                : "Choose a celebration atmosphere for the entire website."}
            </p>
          </div>
          {panel === "menu" ? (
            <div className="flex-1 p-4">
              <Link
                href="/booknow"
                onClick={closePanel}
                className="mb-4 flex min-h-14 items-center gap-3 rounded-2xl bg-luxury-gold px-4 font-bold text-deep-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
              >
                <Ticket size={23} /> Book your celebration{" "}
                <ChevronRight size={19} className="ml-auto" />
              </Link>
              <nav aria-label="Sidebar navigation">
                <p className="mb-2 px-2 text-xs font-bold uppercase tracking-widest text-secondary-text">
                  Explore Carnival Castle
                </p>
                <div className="space-y-1">
                  {mainLinks.map(([label, href, Icon]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={closePanel}
                      aria-current={isActive(href) ? "page" : undefined}
                      className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-royal-purple ${isActive(href) ? "bg-light-lavender text-royal-purple" : "hover:bg-light-surface"}`}
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-light-lavender text-royal-purple">
                        <Icon size={19} />
                      </span>
                      {label}
                      <ChevronRight
                        size={17}
                        className="ml-auto shrink-0 text-secondary-text"
                      />
                    </Link>
                  ))}
                </div>
                <p className="mb-2 mt-6 border-t border-default-border px-2 pt-4 text-xs font-bold uppercase tracking-widest text-secondary-text">
                  More
                </p>
                <div className="space-y-1">
                  {moreLinks.map(([label, href, Icon]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={closePanel}
                      aria-current={isActive(href) ? "page" : undefined}
                      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-royal-purple ${isActive(href) ? "bg-light-lavender text-royal-purple" : "hover:bg-light-surface"}`}
                    >
                      <Icon size={19} className="shrink-0 text-royal-purple" />
                      {label}
                      <ChevronRight
                        size={15}
                        className="ml-auto text-secondary-text"
                      />
                    </Link>
                  ))}
                </div>
              </nav>
              <div className="mt-5 rounded-2xl border border-default-border bg-light-surface p-4">
                <p className="flex items-center gap-2 font-bold text-deep-purple">
                  <Sparkles size={18} className="text-royal-purple" />
                  Festival experience
                </p>
                <p className="mt-1 text-sm text-secondary-text">
                  {theme.label} · {effects ? "Effects on" : "Effects off"}
                </p>
                {festivalConfig.allowPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      setPanel("festival");
                      dialogRef.current?.scrollTo({ top: 0 });
                      closeRef.current?.focus();
                    }}
                    className="mt-3 flex w-full items-center justify-between rounded-xl border border-gold-border bg-brand-white px-3 py-3 text-sm font-semibold text-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                  >
                    Choose a theme
                    <ChevronRight size={17} />
                  </button>
                )}
                <button
                  type="button"
                  aria-pressed={effects}
                  onClick={() => setEffects(!effects)}
                  className="mt-3 flex w-full items-center justify-between rounded-xl bg-brand-white px-3 py-3 text-sm font-semibold text-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                >
                  Festival effects <span>{effects ? "ON" : "OFF"}</span>
                </button>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-default-border px-2 py-3 text-sm font-semibold text-royal-purple"
                >
                  <Phone size={17} />
                  Call us
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-default-border px-2 py-3 text-sm font-semibold text-green-700"
                >
                  <FaWhatsapp size={17} />
                  WhatsApp
                </a>
              </div>
              <div className="mt-4 flex justify-center gap-3">
                {socialLinks.map(([label, href, Icon]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full bg-light-lavender text-royal-purple focus-visible:outline-2 focus-visible:outline-royal-purple"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-default-border bg-light-surface p-3">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal
                    size={22}
                    className="shrink-0 text-royal-purple"
                  />
                  <div>
                    <p className="text-sm font-bold">Animated effects</p>
                    <p className="text-xs text-secondary-text">
                      Particles and festive motion
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Festival effects"
                  aria-pressed={effects}
                  onClick={() => setEffects(!effects)}
                  className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple ${effects ? "border-royal-purple bg-royal-purple" : "border-default-border bg-light-lavender"}`}
                >
                  <span
                    className={`absolute left-1 top-1 size-[22px] rounded-full bg-brand-white shadow-sm transition-transform motion-reduce:transition-none ${effects ? "translate-x-6" : "translate-x-0"}`}
                  />
                  <span className="sr-only">{effects ? "On" : "Off"}</span>
                </button>
              </div>
              {festivalConfig.allowPreview && (
                <>
                  <button
                    type="button"
                    aria-pressed={preview === "auto"}
                    onClick={() => setPreview("auto")}
                    className={`mb-4 flex w-full items-center gap-3 rounded-2xl border p-3 text-left focus-visible:outline-2 focus-visible:outline-royal-purple ${preview === "auto" ? "border-gold-border bg-light-gold/20 ring-1 ring-gold-border" : "border-default-border bg-brand-white"}`}
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-royal-purple text-light-gold">
                      <CalendarDays size={22} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-bold text-deep-purple">
                        Automatic
                      </span>
                      <span className="block text-xs text-secondary-text">
                        Follow the configured festival calendar
                      </span>
                    </span>
                    {preview === "auto" && (
                      <Check size={19} className="text-royal-purple" />
                    )}
                  </button>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-deep-purple">
                      Choose your atmosphere
                    </h3>
                    <span
                      aria-live="polite"
                      className="text-xs font-medium text-secondary-text"
                    >
                      Active: {theme.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
                    {Object.entries(festivalThemes).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={preview === key}
                        onClick={() => setPreview(key)}
                        className={`overflow-hidden rounded-2xl border text-left transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-purple ${preview === key ? "border-gold-border ring-2 ring-gold-border" : "border-default-border"}`}
                      >
                        <span
                          style={{
                            background: `linear-gradient(135deg, ${item.navigation.dark}, ${item.navigation.mid})`,
                          }}
                          className="relative flex h-24 items-center justify-center overflow-hidden"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-4 -top-5 size-20 rounded-full border border-luxury-gold/30"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-4 -right-4 size-24 rounded-full border border-luxury-gold/30"
                          />
                          <FestivalIcon
                            motif={item.motif}
                            className="relative size-14 text-white-text"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2 left-2 flex gap-1"
                          >
                            {item.previewAccents.map((accent) => (
                              <span
                                key={accent}
                                className={`size-2.5 rounded-full ring-1 ring-white-text/50 ${accent}`}
                              />
                            ))}
                          </span>
                          {preview === key && (
                            <span className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-luxury-gold text-deep-purple">
                              <Check size={15} />
                            </span>
                          )}
                        </span>
                        <span className="block bg-brand-white p-3">
                          <span className="block text-sm font-bold leading-snug text-deep-purple">
                            {item.label}
                          </span>
                          <span className="mt-1 block min-h-8 text-[11px] leading-4 text-secondary-text">
                            {item.previewDescription}
                          </span>
                          {key === active && (
                            <span className="mt-2 inline-block rounded-full bg-light-lavender px-2 py-0.5 text-[10px] font-bold text-royal-purple">
                              Active
                            </span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={closePanel}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-luxury-gold px-4 font-bold text-deep-purple hover:bg-light-gold focus-visible:outline-2 focus-visible:outline-royal-purple"
              >
                <Check size={20} />
                Done
              </button>
            </div>
          )}
          <div className="pb-[env(safe-area-inset-bottom)]" />
        </div>
      </dialog>
    </>
  );
}
