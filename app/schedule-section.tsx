"use client";

import { useEffect, useState } from "react";

const schedule = [
  {
    time: "MONDAY (30 MIN)",
    title: "Review & Plan",
    description:
      "Analyze market implied volatility rank, calculate expected ranges, and prepare potential credit spread levels.",
    note: "Pre-market / After office",
  },
  {
    time: "TUE–WED (15 MIN)",
    title: "Monitor & Learn",
    description:
      "Quick check on delta health and time decay progression during designated non-working intervals.",
    note: "Passive theta decay",
  },
  {
    time: "THURSDAY (30 MIN)",
    title: "Manage & Execute",
    description:
      "Execute pre-planned rules for profit taking or position adjustments according to your risk framework.",
    note: "Rule-based management",
  },
  {
    time: "WEEKEND (1–2 HRS)",
    title: "Reflect & Improve",
    description:
      "Attend live interactive review sessions, journal trade logic, and participate in community Q&A.",
    note: "Structured learning",
  },
];

export default function ScheduleSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".schedule-item");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleItems = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleItems[0]) {
          setActiveIndex(Number((visibleItems[0].target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="schedule-section" aria-labelledby="schedule-title">
      <div className="journey-inner schedule-layout">
        <header className="journey-heading schedule-intro">
          <span className="journey-eyebrow"><span /> BUILT FOR YOUR SCHEDULE</span>
          <h2 id="schedule-title">Designed Around <span className="content-highlight content-highlight--mint">Real Life</span> — Not Screen Time</h2>
          <p>Options education should complement your career and personal life, not demand 6 hours of daily chart watching.</p>
          <span className="schedule-progress" aria-live="polite">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span> / {String(schedule.length).padStart(2, "0")} &nbsp; WEEKLY RHYTHM
          </span>
        </header>
        <div className="schedule-list">
          {schedule.map((item, index) => (
            <article
              className={`schedule-item${index === activeIndex ? " is-active" : ""}`}
              data-index={index}
              key={item.time}
            >
              <div className="schedule-marker"><span>0{index + 1}</span></div>
              <div className="schedule-copy">
                <span className="schedule-time">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{item.note}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
