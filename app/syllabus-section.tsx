"use client";

<<<<<<< HEAD
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent } from "react";
=======
import { useEffect, useState, type FormEvent } from "react";
>>>>>>> ccbd970 (Initial commit)

const modules = [
  {
    number: "01",
<<<<<<< HEAD
    title: "Credit Spreads",
=======
    color: "#1769aa",
    title: "Credit Spreads",
    summary: "Build defined-risk credit spreads",
>>>>>>> ccbd970 (Initial commit)
    icon: "spread",
    description:
      "Mastering Bull Put and Bear Call spreads to collect premium with capped risk and defined stop levels.",
  },
  {
    number: "02",
<<<<<<< HEAD
    title: "Hedging Techniques",
=======
    color: "#0a9b88",
    title: "Hedging Techniques",
    summary: "Hedge volatility and portfolio risk",
>>>>>>> ccbd970 (Initial commit)
    icon: "hedge",
    description:
      "Protecting portfolio delta against sudden market shocks, overnight gaps, and high-volatility events.",
  },
  {
    number: "03",
<<<<<<< HEAD
    title: "Iron Condors",
=======
    color: "#7352a3",
    title: "Iron Condors",
    summary: "Trade non-directional ranges",
>>>>>>> ccbd970 (Initial commit)
    icon: "condor",
    description:
      "Structuring non-directional rangebound strategies with double wing protection in stable index environments.",
  },
  {
    number: "04",
<<<<<<< HEAD
    title: "Strike Selection",
=======
    color: "#e97822",
    title: "Strike Selection",
    summary: "Select strikes with probability",
>>>>>>> ccbd970 (Initial commit)
    icon: "strike",
    description:
      "Utilizing Delta, Open Interest, and Expected Move calculations to choose statistically optimal strikes.",
  },
  {
    number: "05",
<<<<<<< HEAD
    title: "Theta & Time Decay",
=======
    color: "#3976b8",
    title: "Theta & Time Decay",
    summary: "Use theta and time decay",
>>>>>>> ccbd970 (Initial commit)
    icon: "theta",
    description:
      "Understanding time decay acceleration curve and how to turn time passage into a consistent structural edge.",
  },
  {
    number: "06",
<<<<<<< HEAD
    title: "Trade Adjustments",
=======
    color: "#bf5a54",
    title: "Trade Adjustments",
    summary: "Adjust positions by clear rules",
>>>>>>> ccbd970 (Initial commit)
    icon: "adjust",
    description:
      "Rolling options, adjusting spreads, and defending positions when tested before panic exits occur.",
  },
  {
    number: "07",
<<<<<<< HEAD
    title: "Position Sizing",
=======
    color: "#33876f",
    title: "Position Sizing",
    summary: "Size trades to protect capital",
>>>>>>> ccbd970 (Initial commit)
    icon: "sizing",
    description:
      "Calculated margin management and allocating capital per setup to ensure survival through adverse market cycles.",
  },
  {
    number: "08",
<<<<<<< HEAD
    title: "Capital Protection",
=======
    color: "#475b78",
    title: "Capital Protection",
    summary: "Set drawdown and loss limits",
>>>>>>> ccbd970 (Initial commit)
    icon: "protect",
    description:
      "Designing drawdown rules, max weekly loss thresholds, and structural risk limits to defend primary equity.",
  },
];

function ModuleIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {name === "spread" && <><path d="M5 24h22M7 20l5-6 4 3 9-10" /><path d="M20 7h5v5" /></>}
      {name === "hedge" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="M10 17h12M18 13l4 4-4 4" /></>}
      {name === "condor" && <><path d="M5 23h22M7 19l5-6 4 4 5-8 4 6" /><path d="M8 8v4M24 8v4" /></>}
      {name === "strike" && <><path d="M6 25V7M6 25h21M10 20l5-5 4 2 7-9" /><circle cx="26" cy="8" r="2" /></>}
      {name === "theta" && <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3M12 4h8" /></>}
      {name === "adjust" && <><path d="M6 10h20M6 22h20" /><circle cx="13" cy="10" r="3" fill="currentColor" /><circle cx="20" cy="22" r="3" fill="currentColor" /></>}
      {name === "sizing" && <><path d="M6 25h20M8 21l5-7 4 3 7-10" /><path d="M20 7h4v4" /></>}
      {name === "protect" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="m11 16 3.2 3.2L21 12" /></>}
    </svg>
  );
}

export default function SyllabusSection() {
<<<<<<< HEAD
  const sectionRef = useRef<HTMLElement>(null);
  const scrollspyList = useRef<HTMLOListElement>(null);
  const clickLock = useRef<number | null>(null);
  const [activeModule, setActiveModule] = useState(0);
=======
>>>>>>> ccbd970 (Initial commit)
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  useEffect(() => {
    if (!leadFormOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLeadFormOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [leadFormOpen]);

<<<<<<< HEAD
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const title = section.querySelector<HTMLElement>("#syllabus-title");
    const heading = section.querySelector<HTMLElement>(".syllabus-heading");
    let startTitleSize = title ? Number.parseFloat(getComputedStyle(title).fontSize) : 60;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateActiveModule = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -bounds.top / scrollDistance));
      const coverProgress = motionPreference.matches ? (progress >= 0.5 ? 1 : 0) : progress;
      const endTitleSize = window.innerWidth <= 680 ? 19 : 24;
      section.style.setProperty("--cover-title-size", `${startTitleSize + (endTitleSize - startTitleSize) * coverProgress}px`);
      section.style.setProperty("--cover-details-opacity", String(1 - coverProgress));
      section.style.setProperty("--cover-author-opacity", String(Math.max(0, Math.min(1, (coverProgress - 0.72) / 0.28))));
      heading?.classList.toggle("is-cover-collapsed", coverProgress >= 0.92);
      const nextModule = Math.min(modules.length - 1, Math.floor(progress * modules.length));

      if (clickLock.current !== null) {
        const sectionBottomReached = bounds.bottom <= window.innerHeight + 1;
        if (nextModule !== clickLock.current && !sectionBottomReached) return;
        clickLock.current = null;
      }

      if (bounds.bottom <= window.innerHeight + 1) {
        setActiveModule(modules.length - 1);
        return;
      }
      setActiveModule((current) => current === nextModule ? current : nextModule);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveModule);
    };
    const onResize = () => {
      if (title) {
        section.style.removeProperty("--cover-title-size");
        startTitleSize = Number.parseFloat(getComputedStyle(title).fontSize);
      }
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    motionPreference.addEventListener("change", onScroll);
    updateActiveModule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionPreference.removeEventListener("change", onScroll);
    };
  }, []);

  useEffect(() => {
    const list = scrollspyList.current;
    if (!list || !window.matchMedia("(max-width: 680px)").matches) return;
    const menu = list.parentElement;
    const syncMarker = () => menu?.style.setProperty("--spy-scroll-left", `${list.scrollLeft}px`);
    list.addEventListener("scroll", syncMarker, { passive: true });
    syncMarker();

    const item = list.children.item(activeModule) as HTMLElement | null;
    if (!item) return () => list.removeEventListener("scroll", syncMarker);
    const itemLeft = item.offsetLeft;
    const itemRight = itemLeft + item.offsetWidth;
    const viewLeft = list.scrollLeft;
    const viewRight = viewLeft + list.clientWidth;
    if (itemLeft < viewLeft || itemRight > viewRight) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({
        left: itemLeft - (list.clientWidth - item.offsetWidth) / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    return () => list.removeEventListener("scroll", syncMarker);
  }, [activeModule]);

  const navigateToModule = (index: number, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setActiveModule(index);
    const section = sectionRef.current;
    if (!section) return;
    clickLock.current = index;
    const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const top = sectionTop + ((index + 0.15) / modules.length) * scrollDistance;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  };

=======
>>>>>>> ccbd970 (Initial commit)
  const requestSyllabus = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const experience = String(formData.get("experience") ?? "");
    const message = `Hi, I would like the detailed options syllabus and a callback.\nName: ${name}\nPhone: ${phone}\nTrading experience: ${experience}`;
    window.open(`https://wa.me/919559421062?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");

    const download = document.createElement("a");
    download.href = "/options-selling-program-syllabus.pdf";
    download.download = "options-selling-program-syllabus.pdf";
    download.click();
    setLeadFormOpen(false);
  };

  return (
<<<<<<< HEAD
    <section className="syllabus-section" id="curriculum" ref={sectionRef} aria-labelledby="syllabus-title">
=======
    <section className="syllabus-section" id="curriculum" aria-labelledby="syllabus-title">
>>>>>>> ccbd970 (Initial commit)
      <div className="syllabus-inner">
        <header className="syllabus-heading">
          <span className="syllabus-eyebrow"><span /> THE SYLLABUS</span>
          <h2 id="syllabus-title">Inside the <span className="content-highlight content-highlight--gold">Professional</span><br className="syllabus-break" /> Option Selling Program</h2>
          <p>A structured 8-module curriculum engineered to turn complex options concepts into actionable, high-probability frameworks.</p>
          <div className="syllabus-cover-meta"><span>PROGRAM YEAR · 2026</span><span>BY TRADERS TRUSTED ACADEMY</span></div>
          <span className="syllabus-author-badge" aria-hidden="true"><b>TTA</b><span>TRADERS TRUSTED ACADEMY</span></span>
        </header>

        <div className="syllabus-body">
<<<<<<< HEAD
          <nav className="syllabus-scrollspy" aria-label="Syllabus modules" style={{ "--active-index": activeModule } as CSSProperties}>
            <span className="syllabus-spy-marker" aria-hidden="true" />
            <ol ref={scrollspyList}>
              {modules.map((module, index) => (
                <li key={module.number}>
                  <a
                    href={`#syllabus-module-${module.number}`}
                    aria-current={activeModule === index ? "location" : undefined}
                    onClick={(event) => navigateToModule(index, event)}
                  >
                    <span>{module.number}</span>{module.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="module-grid">
            {modules.map((module, index) => (
              <article className={`module-card${activeModule === index ? " is-current" : ""}`} id={`syllabus-module-${module.number}`} key={module.number} hidden={activeModule !== index}>
                <div className="module-card-top">
                  <span className="module-number">MODULE {module.number}</span>
                  <span className="module-icon"><ModuleIcon name={module.icon} /></span>
                </div>
                <h3><span className="sr-only">Module {module.number}: </span>{module.title}</h3>
                <p>{module.description}</p>
                <span className="module-index" aria-hidden="true">{module.number}</span>
=======
          <div className="syllabus-cards">
            {modules.map((module) => (
              <article className="syllabus-card" id={`syllabus-module-${module.number}`} key={module.number} style={{ borderTopColor: module.color }}>
                <div className="module-card-top">
                  <span className="module-number">MODULE {module.number}</span>
                  <span className="module-icon" style={{ color: module.color }}><ModuleIcon name={module.icon} /></span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
>>>>>>> ccbd970 (Initial commit)
              </article>
            ))}
          </div>
        </div>

        <div className="syllabus-download">
          <span className="rainbow-border-glow" aria-hidden="true" />
          <span className="rainbow-border-spin" aria-hidden="true" />
          <div className="download-copy"><span className="download-mark" aria-hidden="true">↓</span><span><strong>Explore the complete curriculum</strong><small>Keep the 8-module program outline for reference.</small></span></div>
          <button className="download-button" type="button" onClick={() => setLeadFormOpen(true)}>Download detailed syllabus PDF <span aria-hidden="true">&#8599;</span></button>
        </div>
      </div>

      {leadFormOpen && (
        <div className="lead-modal-backdrop" onClick={() => setLeadFormOpen(false)}>
          <section className="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="lead-modal-close" type="button" aria-label="Close form" onClick={() => setLeadFormOpen(false)}>&times;</button>
<<<<<<< HEAD
            <span className="lead-modal-mark" aria-hidden="true">+</span>
            <h2 id="lead-modal-title">Explore Program &amp; Curriculum</h2>
            <p className="lead-modal-intro">Receive the detailed syllabus brochure and talk to our admissions counselor.</p>
            <form className="lead-form" onSubmit={requestSyllabus}>
              <label className="lead-field"><span className="lead-field-label">Full Name <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" /></svg><input name="name" type="text" placeholder="e.g. Ramesh Kumar" autoComplete="name" autoFocus required /></span></label>
              <label className="lead-field"><span className="lead-field-label">Phone / WhatsApp Number <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5 10 3l2 4.5-2 1.7a15 15 0 0 0 4.8 4.8l1.7-2L21 14l-.5 3c-.2 1.1-1.2 2-2.4 2A15.5 15.5 0 0 1 5 5.9c0-1.2.9-2.2 2-2.4Z" /></svg><input name="phone" type="tel" placeholder="98765 43210" autoComplete="tel" inputMode="tel" pattern="[0-9+() -]{10,}" required /></span></label>
              <label>Trading Experience Level
                <select name="experience" defaultValue="Beginner (0–1 years)">
                  <option>Beginner (0–1 years)</option>
                  <option>Intermediate (1–3 years)</option>
                  <option>Experienced (3+ years)</option>
                </select>
              </label>
              <button className="lead-submit" type="submit">Request syllabus &amp; call back</button>
              <p className="lead-form-note">This opens a WhatsApp message for you to review and send. No high-pressure sales calls.</p>
            </form>
=======
            <div className="lead-modal-form-panel">
              <span className="lead-modal-mark" aria-hidden="true">+</span>
              <h2 id="lead-modal-title">Tell us about your learning goals</h2>
              <p className="lead-modal-intro">Share a few details and our academy team will help you find the right next step.</p>
              <form className="lead-form" onSubmit={requestSyllabus}>
                <label className="lead-field"><span className="lead-field-label">Full Name <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" /></svg><input name="name" type="text" placeholder="e.g. Ramesh Kumar" autoComplete="name" autoFocus required /></span></label>
                <label className="lead-field"><span className="lead-field-label">Phone / WhatsApp <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5 10 3l2 4.5-2 1.7a15 15 0 0 0 4.8 4.8l1.7-2L21 14l-.5 3c-.2 1.1-1.2 2-2.4 2A15.5 15.5 0 0 1 5 5.9c0-1.2.9-2.2 2-2.4Z" /></svg><input name="phone" type="tel" placeholder="98765 43210" autoComplete="tel" inputMode="tel" pattern="[0-9+() -]{10,}" required /></span></label>
                <label className="lead-field lead-experience-field"><span className="lead-field-label">Trading Experience</span>
                  <select name="experience" defaultValue="Beginner (0–1 years)">
                    <option>Beginner (0–1 years)</option>
                    <option>Intermediate (1–3 years)</option>
                    <option>Experienced (3+ years)</option>
                  </select>
                </label>
                <button className="lead-submit" type="submit">Request syllabus <span aria-hidden="true">↗</span></button>
                <p className="lead-form-note">Your details open in WhatsApp for you to review and send. No high-pressure calls.</p>
              </form>
            </div>
            <aside className="lead-modal-info">
              <span className="lead-info-kicker"><i aria-hidden="true" /> Admissions are open</span>
              <h3>Build your trading process with confidence.</h3>
              <p>Get a practical overview of our risk-first options curriculum and speak with the academy team.</p>
              <div className="lead-info-stats">
                <span><strong>08</strong><small>Learning modules</small></span>
                <span><strong>100%</strong><small>Education focused</small></span>
                <span><strong>Risk</strong><small>First approach</small></span>
              </div>
              <div className="lead-info-foot"><span>TRADERS TRUSTED ACADEMY</span><span>STRUCTURE · DISCIPLINE · PRACTICE</span></div>
            </aside>
>>>>>>> ccbd970 (Initial commit)
          </section>
        </div>
      )}
    </section>
  );
}
