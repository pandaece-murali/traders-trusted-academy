const learningPoints = [
  {
    title: "Live Case Studies & Past Trade Reviews",
    description:
      "Analyze how real options positions behaved during high volatility and gap days.",
  },
  {
    title: "Adjustment Decision Trees",
    description:
      "Learn exactly when to roll, adjust, or close a position without guesswork.",
  },
  {
    title: "Journaling & Feedback Loops",
    description:
      "Submit your trade logic for constructive mentor review and refinement.",
  },
];

export default function LearningSection() {
  return (
    <section className="learning-section" aria-labelledby="learning-title">
      <div className="learning-inner">
        <header className="learning-heading">
          <span className="learning-eyebrow"><span /> THE LEARNING EXPERIENCE</span>
          <h2 id="learning-title">Learn From the Process<br />Behind the Trade</h2>
          <p>Understand how professional decision-making is structured — from initial market volatility analysis and strategy selection to systematic risk management and trade review.</p>
        </header>

        <div className="learning-grid">
          {learningPoints.map((point) => (
            <article className="learning-card" key={point.title}>
              <span className="learning-check" aria-hidden="true">✓</span>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </article>
          ))}
        </div>

        <aside className="educational-notice">
          <span className="notice-mark" aria-hidden="true">i</span>
          <p><strong>Educational Notice:</strong> Educational content only. Market outcomes vary and no return is guaranteed. Options trading carries substantial risk of loss.</p>
        </aside>
      </div>
    </section>
  );
}
