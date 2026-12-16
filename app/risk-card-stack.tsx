"use client";

import { useEffect, type CSSProperties } from "react";

type RiskCard = { title: string; description: string };

export default function RiskCardStack({ cards }: { cards: RiskCard[] }) {
  useEffect(() => {
    const stack = document.querySelector<HTMLElement>(".risk-grid");
    const items = stack?.querySelectorAll<HTMLElement>(".risk-card");
    if (!stack || !items?.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || CSS.supports("animation-timeline: view()")) return;

    const updateStackDepth = () => {
      items.forEach((card, index) => {
        let coveredBy = 0;
        for (let laterIndex = index + 1; laterIndex < items.length; laterIndex += 1) {
          const laterCard = items[laterIndex];
          const stickyTop = 96 + laterIndex * 18;
          const coverage = Math.max(0, Math.min(1, (stickyTop + 72 - laterCard.getBoundingClientRect().top) / 72));
          coveredBy += coverage;
        }
        card.style.setProperty("--stack-scale", String(Math.max(0.9, 1 - coveredBy * 0.025)));
      });
    };

    window.addEventListener("scroll", updateStackDepth, { passive: true });
    window.addEventListener("resize", updateStackDepth);
    updateStackDepth();
    return () => {
      window.removeEventListener("scroll", updateStackDepth);
      window.removeEventListener("resize", updateStackDepth);
    };
  }, []);

  return (
    <div className="risk-grid">
      {cards.map((card, index) => (
        <article
          className="risk-card"
          key={card.title}
          style={{ "--stack-offset": `${index * 18}px`, "--stack-index": index } as CSSProperties}
        >
          <span className="risk-number">0{index + 1}</span>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </article>
      ))}
    </div>
  );
}
