export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <figure className="about-media">
          <img
            src="/images/about.jpg"
            alt="آرایشگر در حال کوتاهی موی مشتری در آرایشگاه"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about-body">
          <span className="section-kicker">درباره ما</span>
          <h2 id="about-title" className="section-title">
            درباره آرایشگاه ما
          </h2>
          <p>
            ما معتقدیم هر کوتاهی مو باید بازتاب فردیت، اعتماد به نفس و استایل شخصی
            باشد. هدف ما ارائه خدمات آرایشی حرفه‌ای در فضایی گرم و صمیمی است؛ با ترکیب
            تکنیک‌های آرایشگری سنتی و استایل‌های مدرن.
          </p>
        </div>
      </div>
    </section>
  );
}
