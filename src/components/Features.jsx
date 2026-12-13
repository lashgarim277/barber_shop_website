import { site } from '../data/site.js';

export default function Features() {
  return (
    <section className="features" aria-label="Why choose us">
      <div className="container features-grid">
        {site.features.map((feature) => (
          <article className="feature" key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
