export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="/images/hero.jpg"
        alt="Barber trimming a client’s beard with scissors"
        fetchpriority="high"
        decoding="async"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <h1 id="hero-title" className="hero-title">
          Real men go to
          <br />
          real barbers
        </h1>
        <p className="hero-text">
          Precision cuts. Classic styles. Modern grooming. Experience professional
          barbering tailored to you.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#services">
            Pricing
          </a>
          <a className="btn btn-outline" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
