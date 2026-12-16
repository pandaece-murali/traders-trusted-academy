const academyMoments = [
  { title: "Workshop session", src: "https://traderstrustedacademy.org/main1.png" },
  { title: "Trading setup", src: "https://traderstrustedacademy.org/2nd.png" },
  { title: "Female analyst", src: "https://traderstrustedacademy.org/side2.png" },
  { title: "Trading journal", src: "https://traderstrustedacademy.org/down1.png" },
  { title: "Group celebration", src: "https://traderstrustedacademy.org/down2.png" },
  { title: "Certificate", src: "https://traderstrustedacademy.org/down3.png" },
];

export default function AcademyGallerySection() {
  return (
    <section className="academy-gallery" aria-labelledby="academy-gallery-title">
      <div className="academy-gallery-inner">
        <header className="academy-gallery-heading">
          <span className="academy-gallery-eyebrow"><span /> INSIDE THE ACADEMY</span>
          <h2 id="academy-gallery-title">Moments From Our Learning Community</h2>
          <p>A glimpse into the workshops, mentorship sessions, and professional gatherings that define the Traders Trusted experience.</p>
        </header>

        <div className="academy-gallery-grid">
          {academyMoments.map((moment) => (
            <figure className="academy-moment" key={moment.src}>
              <img src={moment.src} alt={moment.title} loading="lazy" decoding="async" />
              <figcaption><span>{moment.title}</span><span className="gallery-arrow" aria-hidden="true">↗</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
