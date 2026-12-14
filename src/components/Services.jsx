import { site } from '../data/site.js';

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">تعرفه‌ها</span>
            <h2 id="services-title" className="section-title">
              خدمات ما
            </h2>
          </div>
        </div>

        <div className="service-list">
          {site.services.map((service) => (
            <article className="service" key={service.name}>
              <div className="service-row">
                <h3 className="service-name">{service.name}</h3>
                <span className="service-leader" aria-hidden="true" />
                <span className="service-price" dir="ltr">
                  {service.price}
                </span>
              </div>
              <p className="service-desc">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
