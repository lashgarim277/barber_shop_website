import { site } from '../data/site.js';

export default function WhyUs() {
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="container">
        <h2 id="why-title" className="why-title">
          چرا ما؟
        </h2>
        <p className="why-text">
          آرایشگری حرفه‌ای چیزی فراتر از یک کوتاهی موست؛ یک تجربه است.
        </p>

        <div className="gallery">
          {site.gallery.map((image) => (
            <figure className="gallery-item" key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
