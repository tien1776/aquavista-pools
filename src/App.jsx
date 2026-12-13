import { useEffect, useRef, useState } from "react";
import {
  buildStages,
  collections,
  costDrivers,
  finishes,
  navLinks,
  outdoorFeatures,
  packages,
  processSteps,
  projects,
  projectTypes,
  px,
  regions,
  standards,
  stats,
  testimonials,
} from "./data";

const cx = (...parts) => parts.filter(Boolean).join(" ");
const PHONE = "(949) 555-0148";
const PHONE_HREF = "tel:+19495550148";

/* ---------------------------------- icons --------------------------------- */

function ArrowUpRight({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Plus({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function Phone({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M6.5 3h2.4l1.2 4.2-1.9 1.4a12.4 12.4 0 0 0 6.2 6.2l1.4-1.9L20 14.1v2.4A2.5 2.5 0 0 1 17.5 19 14.5 14.5 0 0 1 5 6.5 2.5 2.5 0 0 1 6.5 3Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Pin({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function MenuIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M4 8h16M4 16h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

function WaveMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 12.5c2.6-3 5.4-3 8 0s5.4 3 8 0 5.4-3 8 0" opacity=".5" />
        <path d="M3 19c2.6-3 5.4-3 8 0s5.4 3 8 0 5.4-3 8 0" />
      </g>
    </svg>
  );
}

/* --------------------------------- helpers -------------------------------- */

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Logo({ onNavigate }) {
  return (
    <a href="#top" onClick={onNavigate} className="group flex items-center gap-3 text-cream">
      <WaveMark className="h-8 w-8 text-brass transition-transform duration-500 group-hover:translate-x-0.5" />
      <span className="leading-none">
        <span className="block text-[14px] font-medium tracking-[0.26em]">AQUAVISTA</span>
        <span className="mt-1 block text-[8px] tracking-[0.3em] text-cream/65">POOL CONSTRUCTION</span>
      </span>
    </a>
  );
}

function SectionHeading({ no, eyebrow, title, copy, onDark = false, link }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className={cx("eyebrow flex items-center gap-3", onDark ? "text-brass" : "text-ink/65")}>
          <span>{no}</span>
          <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h2
          className={cx(
            "mt-6 font-display text-[clamp(2.15rem,4.6vw,3.9rem)] leading-[1.02] tracking-[-0.01em]",
            onDark ? "text-cream" : "text-ink",
          )}
        >
          {title}
        </h2>
      </div>
      {(copy || link) && (
        <div className="lg:col-span-5 lg:pb-1">
          {copy && (
            <p className={cx("max-w-md text-sm leading-relaxed md:text-[15px]", onDark ? "text-cream/60" : "text-ink/60")}>
              {copy}
            </p>
          )}
          {link}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- header -------------------------------- */

function MobileMenu({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className="m-0 h-[100dvh] max-h-none w-full max-w-none border-0 bg-ink p-0 text-cream backdrop:bg-ink lg:hidden"
    >
      <div className="flex h-full flex-col">
        <div className="shell flex h-20 items-center justify-between">
          <Logo onNavigate={onClose} />
          <button type="button" onClick={onClose} aria-label="Close menu" className="p-2 text-cream/70 hover:text-cream">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="border-b border-cream/10 py-4 font-display text-3xl leading-none text-cream/90 transition-colors hover:text-brass"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="shell flex flex-col gap-3 pb-10">
          <a
            href="#consult"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-cream px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] text-ink"
          >
            Book a private consultation
          </a>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] text-cream/80"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
        </div>
      </div>
    </dialog>
  );
}

function Header() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          solid ? "border-b border-cream/10 bg-ink/90 backdrop-blur-md" : "bg-gradient-to-b from-ink/60 to-transparent",
        )}
      >
        <div className="shell flex h-20 items-center justify-between lg:h-24">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.14em] text-cream/70 transition-colors hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href={PHONE_HREF} className="hidden items-center gap-2 text-xs text-cream/60 transition-colors hover:text-cream xl:flex">
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
            <a
              href="#consult"
              className="hidden rounded-full border border-cream/30 px-5 py-2.5 text-[10px] uppercase tracking-[0.16em] text-cream transition-colors hover:bg-cream hover:text-ink md:inline-flex"
            >
              Book a consultation
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="p-2 text-cream/80 hover:text-cream lg:hidden"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

/* ----------------------------------- hero --------------------------------- */

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <img
        src={px(10991430, 2000)}
        alt="Infinity-edge pool meeting the sea at dusk"
        fetchPriority="high"
        className="hero-img absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/15 to-ink/55" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-ink/30 md:hidden" aria-hidden="true" />

      <div className="shell pb-28 pt-32 md:pb-16 md:pt-36">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 tracking-[0.22em] text-brass sm:tracking-[0.3em]">
            <span className="h-px w-10 bg-brass/60" aria-hidden="true" />
            Gunite pools · Newport Beach
          </p>
          <h1 className="mt-7 font-display text-[clamp(3rem,7.6vw,6.5rem)] font-light leading-[0.92] tracking-[-0.02em] text-cream">
            Pools built to
            <br className="hidden sm:block" /> <em className="italic text-sand">hold the coast.</em>
          </h1>
          <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-cream/70">
            Excavation, steel, plumbing, gunite, tile, and deck — designed, permitted, and built by one licensed C-53
            crew in Newport Beach since 2010.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#consult"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-sand"
            >
              Book a site visit <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-cream/30 px-7 py-3.5 text-sm text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              See how we build
            </a>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/20 pt-6 md:mt-16">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl text-cream md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-cream/65">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-cream/60">
            Licensed C-53 pool contractor · CA #B-1048821
          </p>
        </div>
      </div>

      <p className="absolute bottom-16 right-8 hidden text-[10px] uppercase tracking-[0.24em] text-cream/60 [writing-mode:vertical-rl] lg:block">
        Est. 2010 — Newport Beach
      </p>
    </section>
  );
}

/* ------------------------------ build standards --------------------------- */

function Standards() {
  return (
    <section aria-label="How we build" className="bg-ink pb-14 pt-2 text-cream md:pb-16">
      <div className="shell grid gap-7 border-t border-cream/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {standards.map(([title, detail]) => (
          <div key={title}>
            <p className="text-[13px] text-cream">{title}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-cream/65">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- collections ----------------------------- */

function CollectionCard({ item, className, delay = 0, compact = false, onOpen }) {
  return (
    <article
      data-reveal
      className={cx("reveal group relative isolate overflow-hidden bg-moss", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <img
        src={px(item.img, compact ? 900 : 1400)}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-ink/20" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,23,20,.97)_0%,rgba(10,23,20,.88)_24%,rgba(10,23,20,.55)_50%,rgba(10,23,20,.12)_100%)]"
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col justify-between p-6 md:p-7">
        <div className="flex items-start justify-between">
          <span className="rounded-full border border-cream/25 px-3 py-1 text-[10px] tracking-[0.24em] text-cream/80">
            {item.no}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-ink/25 px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-cream/85 backdrop-blur-sm">
            View details <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div>
          <p className="eyebrow text-sand">{item.tag}</p>
          <h3 className="mt-2 font-display text-3xl leading-none text-cream md:text-[2.4rem]">{item.name}</h3>
          {!compact && <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">{item.copy}</p>}
          <dl className="mt-5 flex gap-8 border-t border-cream/20 pt-4 text-[10px] uppercase tracking-[0.16em] text-cream/65">
            <div>
              <dt>Size</dt>
              <dd className="mt-1 text-[11px] text-cream/85">{item.size}</dd>
            </div>
            <div>
              <dt>Build</dt>
              <dd className="mt-1 text-[11px] text-cream/85">{item.timeline}</dd>
            </div>
          </dl>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(item)}
        className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sand"
        aria-label={`View details for ${item.name}`}
      />
    </article>
  );
}

function CollectionDialog({ item, onClose }) {
  const ref = useRef(null);
  const [shot, setShot] = useState(0);
  const shots = item ? [{ img: item.img, alt: item.alt }, ...(item.gallery || [])] : [];
  const active = Math.min(shot, shots.length - 1);

  useEffect(() => {
    setShot(0);
  }, [item]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (item && !el.open) el.showModal();
    if (!item && el.open) el.close();
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [item]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[min(1100px,calc(100%-2rem))] max-w-none border-0 bg-transparent p-0 text-ink backdrop:bg-ink/70"
    >
      {item && (
        <div className="overflow-hidden bg-cream shadow-2xl">
          <div className="grid md:grid-cols-2">
            <div className="flex min-h-[280px] flex-col bg-moss md:min-h-[560px]">
              <div className="relative flex-1">
                <img
                  src={px(shots[active].img, 1600)}
                  alt={shots[active].alt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/60 px-3 py-1 text-[10px] tracking-[0.16em] text-cream backdrop-blur">
                  {active + 1} / {shots.length}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 bg-ink p-1.5">
                {shots.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setShot(i)}
                    aria-pressed={i === active}
                    aria-label={`Show photo ${i + 1} of ${shots.length}`}
                    className={cx(
                      "relative h-14 overflow-hidden transition-opacity md:h-16",
                      i === active ? "opacity-100 ring-2 ring-sand" : "opacity-55 hover:opacity-90",
                    )}
                  >
                    <img src={px(s.img, 300)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col p-7 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-sage">
                  <span>{item.no}</span> <span className="mx-2 opacity-40">/</span> {item.tag}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close details"
                  className="shrink-0 p-2 text-ink/60 transition-colors hover:text-ink"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
              <h3 className="mt-5 font-display text-4xl leading-none md:text-5xl">{item.name}</h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">{item.copy}</p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/65">Typical size</dt>
                  <dd className="mt-2 font-display text-2xl">{item.size}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/65">Build timeline</dt>
                  <dd className="mt-2 font-display text-2xl">{item.timeline}</dd>
                </div>
              </dl>
              <p className="mt-8 text-[13px] leading-relaxed text-ink/65">
                Every {item.name.toLowerCase()} project includes structural engineering, permits, gunite shell, plumbing,
                and a dedicated project manager. Final scope is priced after a site visit.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
                <a
                  href="#consult"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-cream transition-colors hover:bg-moss"
                >
                  Book a site visit <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-[11px] text-ink/60">Licensed C-53 · Newport Beach</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Collections() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="collections" className="bg-cream py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          no="01"
          eyebrow="What we build"
          title={
            <>
              Four pool types. <em className="italic text-sage">Each drawn to site.</em>
            </>
          }
          copy="A starting point, not a catalogue. Every pool is drawn to the property line, engineered for coastal soil, permitted, and shot in gunite by our own crew."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <CollectionCard
            item={collections[0]}
            className="min-h-[440px] lg:col-span-7 lg:min-h-[700px]"
            onOpen={setSelected}
          />
          <div className="grid gap-5 lg:col-span-5 lg:grid-rows-3">
            {collections.slice(1).map((item, index) => (
              <CollectionCard
                key={item.no}
                item={item}
                compact
                className="min-h-[230px]"
                delay={(index + 1) * 90}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>

        <p className="mt-12 text-[10px] uppercase tracking-[0.18em] text-ink/65">On site this month</p>
        <ul className="mt-4 grid gap-5 sm:grid-cols-3">
          {buildStages.map(([label, img, alt]) => (
            <li key={label} className="relative aspect-[4/3] overflow-hidden bg-moss">
              <img
                src={px(img, 800)}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-ink/75 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-cream">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <CollectionDialog item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

/* ------------------------------- outdoor living --------------------------- */

function OutdoorLiving() {
  return (
    <section id="outdoor" className="overflow-hidden bg-deep py-24 text-cream md:py-32">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-7">
          <div data-reveal className="reveal relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:aspect-[4/5]">
            <img
              src={px(19075398, 1200)}
              alt="Modern villa at dusk with an illuminated pool and covered outdoor lounge"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            data-reveal
            className="reveal absolute bottom-5 right-4 w-[44%] max-w-[250px] border-[6px] border-deep sm:right-6 lg:bottom-8 lg:right-8"
            style={{ transitionDelay: "220ms" }}
          >
            <img
              src={px(26223465, 800)}
              alt="Timber pool pavilion glowing with warm light after dark"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-8">
          <p className="eyebrow flex items-center gap-3 text-brass">
            <span>02</span>
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            <span>Hardscape &amp; structures</span>
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
            The pool is half the job. <em className="italic text-brass">We build the rest.</em>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
            The same crew sets the decks, retaining walls, kitchens, and shade — one superintendent, one schedule, and
            drainage that answers to the water.
          </p>

          <ul className="mt-10">
            {outdoorFeatures.map(([title, detail], index) => (
              <li key={title} className="flex gap-5 border-t border-cream/10 py-4">
                <span className="mt-0.5 text-[10px] tracking-[0.2em] text-brass">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-sm text-cream">{title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-cream/65">{detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href="#finishes"
            className="mt-8 inline-flex items-center gap-3 border-b border-cream/25 pb-1 text-[11px] uppercase tracking-[0.16em] text-cream/80 transition-colors hover:border-cream hover:text-cream"
          >
            See how it comes together <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- finishes ------------------------------ */

function Finishes() {
  const [active, setActive] = useState(0);
  const finish = finishes[active];

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next;
    if (step) next = (active + step + finishes.length) % finishes.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = finishes.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`finish-tab-${finishes[next].id}`)?.focus();
  };

  return (
    <section id="finishes" className="bg-cream py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          no="03"
          eyebrow="Materials & finishes"
          title={
            <>
              The details you can feel <em className="italic text-sage">barefoot.</em>
            </>
          }
          copy="Tile, coping, decking, and plaster decide whether a pool looks expensive from across the yard — and feels right underfoot."
        />

        <div data-reveal className="reveal mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Materials and finishes"
              onKeyDown={onKeyDown}
              className="-mx-1 flex gap-1 overflow-x-auto pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {finishes.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.id}
                    id={`finish-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`finish-panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    className={cx(
                      "group flex shrink-0 items-baseline gap-3 border-b border-ink/12 px-1 py-4 text-left transition-colors lg:w-full lg:border-b-0 lg:border-t lg:py-5",
                      selected ? "text-ink" : "text-ink/65 hover:text-ink/70",
                    )}
                  >
                    <span className={cx("text-[10px] tracking-[0.2em]", selected ? "text-sage" : "text-ink/65")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl lg:text-2xl">{item.name}</span>
                    <span
                      className={cx(
                        "ml-auto hidden h-px w-6 bg-current transition-opacity lg:block",
                        selected ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`finish-panel-${finish.id}`}
            role="tabpanel"
            aria-labelledby={`finish-tab-${finish.id}`}
            className="min-w-0 lg:col-span-7"
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-sand">
              <img
                key={finish.id}
                src={px(finish.img, 1400)}
                alt={finish.alt}
                loading="lazy"
                decoding="async"
                className="fade-img h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ink/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream backdrop-blur">
                {finish.name}
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-ink/65">{finish.blurb}</p>
              <div className="shrink-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink/65">Samples</p>
                <div className="mt-2 flex gap-2" aria-hidden="true">
                  {finish.swatches.map((color) => (
                    <span
                      key={color}
                      className="h-7 w-7 rounded-full border border-ink/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <p className="mt-3 max-w-[200px] text-[11px] leading-snug text-ink/65">{finish.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 3d preview ------------------------------- */

function DesignPreview() {
  const [mode, setMode] = useState("day");

  return (
    <section className="bg-[#ece4d6] py-24 md:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-ink/65">
            <span>04</span>
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            <span>3D design preview</span>
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
            Walk the backyard <em className="italic text-sage">before</em> we break ground.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65">
            You approve a photoreal render of your own lot — materials, planting, lighting, and water colour — before a
            single shovel turns.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "Your actual lot, elevations, and sight lines",
              "Real tile, stone, and plaster samples",
              "Day and dusk lighting studies",
              "One free revision round before approval",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-[13px] text-ink/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#consult"
            className="mt-9 inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-ink"
          >
            Request your 3D preview <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div data-reveal className="reveal lg:col-span-7">
          <div className="overflow-hidden rounded-sm bg-ink shadow-[0_30px_80px_-40px_rgba(10,23,20,.55)]">
            <div className="flex items-center justify-between gap-4 border-b border-cream/10 px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-cream/20" />
                <span className="h-2 w-2 rounded-full bg-cream/20" />
                <span className="h-2 w-2 rounded-full bg-cream/20" />
              </div>
              <p className="hidden text-[9px] uppercase tracking-[0.22em] text-cream/60 sm:block">
                aquavista / lot-14-crystal-cove
              </p>
              <div className="flex rounded-full border border-cream/15 p-0.5">
                {["day", "dusk"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={mode === option}
                    onClick={() => setMode(option)}
                    className={cx(
                      "rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.16em] transition-colors",
                      mode === option ? "bg-cream text-ink" : "text-cream/65 hover:text-cream",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={px(9489813, 1400)}
                alt="Dusk render of a lounger-lined pool terrace with palm trees"
                loading="lazy"
                decoding="async"
                className={cx(
                  "h-full w-full object-cover transition-[filter] duration-700",
                  mode === "dusk" ? "brightness-[.62] saturate-[1.15]" : "brightness-[1.06] saturate-[.95]",
                )}
              />
              <div
                className={cx(
                  "pointer-events-none absolute inset-0 transition-colors duration-700",
                  mode === "dusk" ? "bg-[#0b2233]/35" : "bg-transparent",
                )}
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ink/55 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-cream backdrop-blur">
                3D concept
              </span>
              <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-cream/80">
                Lot 14 · Crystal Cove
              </span>
              <span className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.2em] text-cream/60">
                {mode === "dusk" ? "Dusk study" : "Day study"}
              </span>
            </div>
          </div>
          <p className="mt-4 text-[11px] tracking-wide text-ink/65">
            Concept 03 · Crystal Cove Residence — shown at day and dusk.
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- process -------------------------------- */

function Process() {
  const [open, setOpen] = useState(0);

  return (
    <section id="process" className="bg-cream py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow flex items-center gap-3 text-ink/65">
              <span>05</span>
              <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
              <span>How we build</span>
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">
              Five stages, <em className="italic text-sage">permits to first swim.</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/60">
              One project manager, one crew, and a written schedule with inspection dates you can hold us to.
            </p>
            <a
              href="#consult"
              className="mt-8 inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-ink"
            >
              Start with a consultation <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          {processSteps.map((step, index) => {
            const isOpen = open === index;
            return (
              <div key={step.no} className="border-t border-ink/15 last:border-b">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`step-${step.no}`}
                    className="group flex w-full items-baseline gap-5 py-6 text-left"
                  >
                    <span className={cx("text-[10px] tracking-[0.2em]", isOpen ? "text-sage" : "text-ink/65")}>
                      {step.no}
                    </span>
                    <span
                      className={cx(
                        "font-display text-2xl leading-tight transition-colors md:text-3xl",
                        isOpen ? "text-ink" : "text-ink/55 group-hover:text-ink",
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="ml-auto flex items-center gap-4">
                      <span className="hidden text-[10px] uppercase tracking-[0.16em] text-ink/65 sm:block">
                        {step.duration}
                      </span>
                      <Plus
                        className={cx(
                          "h-4 w-4 shrink-0 text-ink/50 transition-transform duration-300",
                          isOpen && "rotate-45",
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`step-${step.no}`}
                  role="region"
                  aria-label={step.title}
                  className={cx(
                    "grid transition-[grid-template-rows] duration-500 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-9 pr-2 sm:pl-10">
                      <p className="max-w-lg text-sm leading-relaxed text-ink/65">{step.copy}</p>
                      <p className="mt-4 text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink/65">
                        <span className="text-sage">You receive</span> — {step.receive}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- projects ------------------------------- */

function ProjectCard({ project, className }) {
  return (
    <article data-reveal className={cx("reveal group relative overflow-hidden bg-moss", className)}>
      <img
        src={px(project.img, 1400)}
        alt={project.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 to-transparent" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
        <p className="eyebrow text-brass">{project.location}</p>
        <h3 className="mt-2 font-display text-3xl leading-none text-cream md:text-4xl">{project.title}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-cream/20 pt-4 text-[10px] uppercase tracking-[0.14em] text-cream/55">
          <span>{project.scope}</span>
          <span>{project.timeline}</span>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-ink py-24 text-cream md:py-32">
      <div className="shell">
        <SectionHeading
          onDark
          no="06"
          eyebrow="Featured projects"
          title={
            <>
              Landmark builds, <em className="italic text-brass">documented.</em>
            </>
          }
          copy="Scope, materials, and timeline on every project — including the before-and-after that sold the idea."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <ProjectCard project={projects[0]} className="min-h-[360px] lg:col-span-7 lg:min-h-[560px]" />
          <div className="grid gap-5 lg:col-span-5 lg:grid-rows-2">
            {projects.slice(1).map((project) => (
              <ProjectCard key={project.title} project={project} className="min-h-[250px]" />
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-cream/10 pt-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-cream/60">Licensed C-53 · 500+ pools completed</p>
          <a
            href="#consult"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-cream/70 transition-colors hover:text-cream"
          >
            Ask for the full portfolio <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- investment ------------------------------ */

function Investment() {
  return (
    <section id="investment" className="bg-cream py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          no="07"
          eyebrow="Investment guide"
          title={
            <>
              Honest numbers, <em className="italic text-sage">before</em> we draw.
            </>
          }
          copy="Pool construction is priced by site, not by square foot — access, soil, and engineering move the number more than size does. Ranges cover design, permits, and build."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {packages.map((pack) => (
            <div
              key={pack.name}
              data-reveal
              className={cx(
                "reveal flex flex-col justify-between border p-7",
                pack.featured ? "border-ink bg-ink text-cream" : "border-ink/15",
              )}
            >
              <div>
                {pack.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-brass px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-ink">
                    Most requested
                  </span>
                )}
                <h3 className="font-display text-2xl">{pack.name}</h3>
                <p
                  className={cx(
                    "mt-1 text-[10px] uppercase tracking-[0.14em]",
                    pack.featured ? "text-cream/65" : "text-ink/65",
                  )}
                >
                  {pack.meta}
                </p>
                <p className="mt-8 font-display text-5xl leading-none">{pack.price}</p>
                <p className={cx("mt-2 text-[11px]", pack.featured ? "text-cream/65" : "text-ink/65")}>
                  starting investment
                </p>
              </div>

              <ul
                className={cx(
                  "mt-8 space-y-2.5 border-t pt-6 text-[13px]",
                  pack.featured ? "border-cream/15" : "border-ink/10",
                )}
              >
                {pack.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check className={cx("mt-0.5 h-3.5 w-3.5 shrink-0", pack.featured ? "text-brass" : "text-sage")} />
                    <span className={pack.featured ? "text-cream/75" : "text-ink/65"}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl">What moves the number</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {costDrivers.map((driver) => (
                <li key={driver} className="flex gap-3 text-[13px] text-ink/65">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                  {driver}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Most clients finance the build rather than pay cash. Approved plans currently start around{" "}
              <span className="text-ink">$1,240/month</span>.
            </p>
            <a
              href="#consult"
              className="mt-5 inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-ink"
            >
              Request the investment guide <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-8 text-[11px] leading-snug text-ink/65">
              Indicative ranges for coastal California, 2026. Every property is priced individually after a site visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- testimonials ----------------------------- */

function Testimonials() {
  return (
    <section className="bg-[#ece4d6] py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink/65">
              <span>08</span>
              <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
              <span>Client stories</span>
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
              The people who <em className="italic text-sage">live outside.</em>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-5xl leading-none">4.9</p>
            <div>
              <p role="img" aria-label="Rated 4.9 out of 5" className="text-sm tracking-[0.2em] text-brass">
                <span aria-hidden="true">★★★★★</span>
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-ink/65">68 reviews · Google</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} data-reveal className="reveal flex flex-col justify-between border-t border-ink/20 pt-6">
              <blockquote className="font-display text-xl leading-snug text-ink/85 md:text-[1.35rem]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss/10 font-display text-sm text-sage" aria-hidden="true">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-[13px] text-ink">{item.name}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-ink/65">{item.place}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ destinations ------------------------------ */

function Destinations() {
  return (
    <section className="bg-deep py-24 text-cream md:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div data-reveal className="reveal relative aspect-[4/3] overflow-hidden">
            <img
              src={px(9400976, 1200)}
              alt="Aerial view of a large swimming pool surrounded by palms"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-ink/55 px-3 py-1 text-[9px] uppercase tracking-[0.2em] backdrop-blur">
              Destination build · Kona
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <p className="eyebrow flex items-center gap-3 text-brass">
            <span>09</span>
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            <span>Where we build</span>
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
            Coastal by default. <em className="italic text-brass">Anywhere</em> by request.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
            Our crews work Newport, Laguna, and the desert. For second homes, we assemble a local build team and manage
            it from here — same drawings, same project manager, same weekly photos.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-x-8 border-t border-cream/15">
            {regions.map((region) => (
              <li key={region} className="flex items-center gap-2 border-b border-cream/10 py-2.5 text-[13px] text-cream/75">
                <Pin className="h-3.5 w-3.5 shrink-0 text-brass" />
                {region}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-cream/60">
            Destination builds · Hawaii · Cabo · Lake Tahoe
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- consultation ---------------------------- */

function Field({ label, name, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="text-[10px] uppercase tracking-[0.18em] text-ink/65">
        {label}
        {props.required && <span className="text-brass"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        {...props}
        className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
      />
    </div>
  );
}

function ConsultForm() {
  const [sent, setSent] = useState(false);

  return (
    <div data-reveal className="reveal bg-cream p-6 text-ink sm:p-9">
      {sent ? (
        <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/15">
            <Check className="h-6 w-6 text-sage" />
          </span>
          <h3 className="mt-6 font-display text-3xl leading-tight">Thank you — we have your details.</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
            A designer will call within one business day to schedule your private consultation.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-8 border-b border-ink/30 pb-1 text-[10px] uppercase tracking-[0.16em] transition-colors hover:border-ink"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl">Book a private consultation</h3>
            <span className="text-[9px] uppercase tracking-[0.16em] text-ink/65">No obligation</span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Field label="Full name" name="name" autoComplete="name" required />
            <Field label="Email" name="email" type="email" autoComplete="email" required />
            <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
            <div>
              <label htmlFor="project" className="text-[10px] uppercase tracking-[0.18em] text-ink/65">
                Project type
              </label>
              <select
                id="project"
                name="project"
                defaultValue={projectTypes[0]}
                className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 text-sm focus:border-ink focus:outline-none"
              >
                {projectTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-[10px] uppercase tracking-[0.18em] text-ink/65">
                Tell us about the site
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Lot size, timeline, must-haves…"
                className="mt-2 w-full resize-none border-b border-ink/25 bg-transparent py-2 text-sm placeholder:text-ink/30 focus:border-ink focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[11px] uppercase tracking-[0.18em] text-cream transition-colors hover:bg-moss sm:w-auto"
          >
            Request consultation <ArrowUpRight className="h-4 w-4" />
          </button>
          <p className="mt-4 text-[11px] leading-snug text-ink/65">
            We reply within one business day. Your details stay with our design team.
          </p>
        </form>
      )}
    </div>
  );
}

function Consult() {
  return (
    <section id="consult" className="relative isolate overflow-hidden bg-ink py-24 text-cream md:py-32">
      <img
        src={px(756493, 1600)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/55" aria-hidden="true" />

      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-brass">
            <span>10</span>
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            <span>Private consultation</span>
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.02]">
            Tell us about <em className="italic text-sand">the site.</em>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/65">
            A 90-minute site visit, no obligation. Bring photos, a survey if you have one, a rough budget, and how you
            want to use the water.
          </p>

          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Studio</dt>
              <dd className="mt-1 leading-relaxed text-cream/80">
                1200 Pacific Coast Hwy
                <br />
                Newport Beach, CA 92660
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Call</dt>
              <dd className="mt-1">
                <a href={PHONE_HREF} className="text-cream/80 transition-colors hover:text-brass">
                  {PHONE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Email</dt>
              <dd className="mt-1">
                <a href="mailto:hello@aquavista.com" className="text-cream/80 transition-colors hover:text-brass">
                  hello@aquavista.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Hours</dt>
              <dd className="mt-1 text-cream/80">Mon–Fri, 8am–5pm</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <ConsultForm />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- footer -------------------------------- */

function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-cream md:pb-12">
      <div className="shell">
        <div className="grid gap-10 border-b border-cream/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
              Custom pool construction and outdoor living, built one property at a time since 2010.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[13px] text-cream/65 transition-colors hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Visit</h2>
            <address className="mt-4 space-y-1 text-[13px] not-italic leading-relaxed text-cream/65">
              <p>1200 Pacific Coast Hwy</p>
              <p>Newport Beach, CA 92660</p>
              <p className="pt-2">
                <a href={PHONE_HREF} className="transition-colors hover:text-cream">
                  {PHONE}
                </a>
              </p>
              <p>
                <a href="mailto:hello@aquavista.com" className="transition-colors hover:text-cream">
                  hello@aquavista.com
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] uppercase tracking-[0.2em] text-cream/60">Follow</h2>
            <ul className="mt-4 space-y-2.5">
              {["Instagram", "Pinterest", "Houzz"].map((network) => (
                <li key={network} className="text-[13px] text-cream/65">
                  {network}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-[10px] uppercase tracking-[0.14em] text-cream/60">
          <p>© {new Date().getFullYear()} Aquavista Pools</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>C-53 Pool Contractor · CA #B-1048821</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------- mobile bar ------------------------------ */

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <div className="flex gap-2">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 py-3 text-[10px] uppercase tracking-[0.14em] text-ink"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href="#consult"
          className="flex flex-[1.5] items-center justify-center rounded-full bg-ink py-3 text-[10px] uppercase tracking-[0.14em] text-cream"
        >
          Book a consultation
        </a>
      </div>
    </div>
  );
}

/* ----------------------------------- page --------------------------------- */

export default function App() {
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Standards />
        <Collections />
        <OutdoorLiving />
        <Finishes />
        <DesignPreview />
        <Process />
        <Projects />
        <Investment />
        <Testimonials />
        <Destinations />
        <Consult />
      </main>

      <Footer />
      <MobileBar />
    </>
  );
}
