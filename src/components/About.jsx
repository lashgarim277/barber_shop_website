export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <figure className="about-media">
          <img
            src="/images/about.jpg"
            alt="Barber working on a client’s haircut inside the barber shop"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about-body">
          <span className="section-kicker">About us</span>
          <h2 id="about-title" className="section-title">
            About our barbershop
          </h2>
          <p>
            We believe every haircut should reflect individuality, confidence, and
            personal style. Our goal is to provide professional grooming services in a
            welcoming atmosphere, combining traditional barbering techniques with
            modern styles.
          </p>
        </div>
      </div>
    </section>
  );
}
