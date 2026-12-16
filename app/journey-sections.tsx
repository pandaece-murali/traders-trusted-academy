import Image from "next/image";
import ScheduleSection from "./schedule-section";

const riskPoints = [
  {
    title: "Options Involve Substantial Risk",
    description:
      "Trading options entails significant risk of capital loss. Unmanaged positions can result in rapid losses. You must never trade with money you cannot afford to lose.",
  },
  {
    title: "Educational Outcomes Depend on Discipline",
    description:
      "Completing a program does not automatically make you profitable. Success depends on your discipline, risk control, practice, and personal emotional control.",
  },
  {
    title: "No Guaranteed Returns",
    description:
      "Traders Trusted Academy does NOT offer fixed return schemes, tips, advisory calls, or profit guarantees. Anyone claiming guaranteed market returns is misrepresenting reality.",
  },
  {
    title: "Past Performance Disclosures",
    description:
      "Historical strategy performance or case study reviews shown in class do not guarantee future market behavior. Market dynamics shift over time.",
  },
];

const questions = [
  "Is this program suitable for complete beginners?",
  "What exactly will I learn in this program?",
  "How much time do I need to dedicate weekly?",
  "Is this financial advice or a trade recommendation service?",
  "Are market returns guaranteed?",
  "What risks are involved in options selling?",
  "Do I need previous options trading experience?",
  "How does mentorship and support work?",
  "What learning material is included?",
];

export default function JourneySections() {
  return (
    <>
      <section className="shorts-section" id="case-study-reels" aria-labelledby="shorts-title">
        <div className="journey-inner shorts-layout">
          <div className="shorts-emblem" aria-hidden="true"><span>▶</span><small>SHORTS</small></div>
          <div className="shorts-copy">
            <span className="journey-eyebrow"><span /> FOLLOW OUR JOURNEY</span>
            <h2 id="shorts-title">Daily Insights on YouTube Shorts</h2>
            <p>Short-form education. Real market breakdowns. No hype — just structured learning in 60 seconds or less.</p>
          </div>
        </div>
      </section>

      <ScheduleSection />

      <section className="transparency-section" aria-labelledby="transparency-title">
        <div className="journey-inner">
          <header className="journey-heading transparency-heading">
            <span className="journey-eyebrow"><span /> RADICAL TRANSPARENCY</span>
            <h2 id="transparency-title">Let&apos;s Talk About Risk Honestly.</h2>
            <p>We believe in full transparency. Financial education should empower you with realistic expectations rather than dangerous promises.</p>
          </header>
          <div className="risk-grid">
            {riskPoints.map((point, index) => (
              <article className="risk-card" key={point.title}>
                <span className="risk-number">0{index + 1}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="instructor-section" id="meet-bharat" aria-labelledby="instructor-title">
        <div className="journey-inner instructor-layout">
          <div className="instructor-image-wrap">
            <Image src="/instructor.png" alt="Bharat Sharma speaking at an academy event" width={609} height={813} sizes="(max-width: 760px) 80vw, 40vw" />
            <span className="instructor-image-label">BHARAT SHARMA <i /> FOUNDER &amp; MENTOR</span>
          </div>
          <div className="instructor-copy">
            <span className="journey-eyebrow"><span /> MEET YOUR INSTRUCTOR</span>
            <h2 id="instructor-title">Bharat Sharma</h2>
            <p className="instructor-role">Founder, Mentor &amp; Trader</p>
            <blockquote>&ldquo;A Mentor Should Teach From the Market, Not Just From a Book.&rdquo;</blockquote>
            <p>Bharat Sharma is an NISM-qualified professional, active trader, and crypto investor with 10+ years of practical experience across the Forex, Stock, and Cryptocurrency markets. He strongly believes that trading education should come from real market experience, not just theory.</p>
            <p>Having trained 5,000+ students globally through offline and online classes, his practical and live market approach focuses on helping traders understand market analysis, risk management, options trading, and hedging strategies, empowering them to make independent, rule-based decisions.</p>
            <div className="instructor-stats">
              <div><strong>10+</strong><span>Years Market Experience</span></div>
              <div><strong>5,000+</strong><span>Students Mentored</span></div>
              <div><strong>100%</strong><span>Practical &amp; Live Focus</span></div>
            </div>
            <a className="orientation-link" href="https://wa.me/919559421062" target="_blank" rel="noreferrer">Meet the trainer in live orientation <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="faq-section" id="faqs" aria-labelledby="faq-title">
        <div className="journey-inner">
          <header className="journey-heading">
            <span className="journey-eyebrow"><span /> TRANSPARENT ANSWERS</span>
            <h2 id="faq-title">Frequently Asked Questions</h2>
            <p>Everything you need to know about our program before deciding to enroll.</p>
          </header>
          <div className="question-grid">
            {questions.map((question, index) => (
              <article className="question-card" key={question}>
                <span>0{index + 1}</span><h3>{question}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="next-step-section" aria-labelledby="next-step-title">
        <div className="next-step-orbit" aria-hidden="true" />
        <div className="journey-inner next-step-inner">
          <span className="journey-eyebrow"><span /> TAKE THE NEXT STEP</span>
          <h2 id="next-step-title">Build Understanding Before Taking Decisions.</h2>
          <p>Explore the curriculum, understand the methodology, and decide whether the program is right for your learning goals.</p>
          <div className="next-step-actions">
            <a href="#curriculum">Explore program <span aria-hidden="true">↗</span></a>
            <a href="https://wa.me/919559421062" target="_blank" rel="noreferrer">Talk to the team <span aria-hidden="true">↗</span></a>
          </div>
          <small>Educational program · No guaranteed returns · Market risk applies</small>
        </div>
      </section>

      <footer className="academy-footer">
        <div className="journey-inner">
          <div className="footer-main-grid">
            <div className="footer-brand-block">
              <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">T</span><span className="brand-name">TRADERS TRUSTED<small>ACADEMY</small></span></a>
              <p>India&apos;s premier mentorship institute for institutional option selling, non-directional hedging, and quantitative risk management. Built for disciplined working professionals and serious traders.</p>
              <div className="footer-rating"><span aria-label="5 stars">★★★★★</span><strong>4.9/5</strong><i />2,500+ Alumni Mentored</div>
            </div>
            <div className="footer-nav-block">
              <h3>Explore</h3>
              <a href="#curriculum">Curriculum <span>›</span></a>
              <a href="#philosophy">Philosophy <span>›</span></a>
              <a href="#curriculum">6-Phase Syllabus <span>›</span></a>
              <a href="#learning-title">Live Trading Floor <span>›</span></a>
              <a href="#case-study-reels">Case Study Reels <span>›</span></a>
              <a href="#meet-bharat">Meet Bharat Sharma <span>›</span></a>
              <a href="#faqs">FAQs <span>›</span></a>
            </div>
            <div className="footer-contact-block">
              <h3>Campus &amp; Location</h3>
              <strong>Traders Trusted Academy</strong>
              <p>Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India</p>
              <a className="map-link" href="https://maps.google.com/?q=Traders+Trusted+Academy,+Krishna+Nagar+Colony,+Alambagh,+Lucknow,+Uttar+Pradesh,+India" target="_blank" rel="noreferrer">Open on Google Maps <span>↗</span></a>
              <a className="footer-whatsapp" href="https://wa.me/919559421062" target="_blank" rel="noreferrer"><span>WhatsApp</span><small>WhatsApp: +91 9559421062</small></a>
            </div>
            <div className="footer-app-block">
              <h3>Mobile App &amp; Learning</h3>
              <p>Access live class recordings, trading journals, and mentorship webinars right from your smartphone.</p>
              <span className="play-store-badge"><small>Download on</small><strong>Google Play Store</strong></span>
              <h4>Connect With Us Across Official Channels</h4>
              <div className="social-list"><span>Facebook</span><span>Telegram</span><a href="https://wa.me/919559421062" target="_blank" rel="noreferrer">WhatsApp</a><span>Mobile App</span><a href="https://maps.google.com/?q=Traders+Trusted+Academy,+Lucknow,+India" target="_blank" rel="noreferrer">Google Map</a></div>
            </div>
          </div>
          <div className="footer-disclosures">
            <p><strong>Educational Disclaimer:</strong> Traders Trusted Academy is an independent educational mentorship provider. All course modules, strategies, live charts, and case studies are strictly for informational and educational purposes. We do not provide SEBI-registered stock advisory, buy/sell tips, portfolio management, or financial investment advice.</p>
            <p><strong>Risk Warning:</strong> Trading derivatives (options and futures) involves substantial financial risk and is not suitable for all retail participants. Past performance and historical case study analyses do not guarantee future market outcomes. Capital preservation and disciplined risk-per-trade management must remain the individual student&apos;s sole responsibility.</p>
          </div>
          <div className="footer-legal"><span>© 2026 Traders Trusted Academy. All rights reserved.</span><div><span>Privacy Policy</span><span>Terms of Education</span><span>Refund Policy</span><span>Risk Disclosure</span></div></div>
        </div>
      </footer>
    </>
  );
}
