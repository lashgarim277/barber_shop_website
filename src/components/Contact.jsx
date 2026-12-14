import { bookingLink, mapLink, site } from '../data/site.js';

const { contact } = site;

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="section-kicker">به ما سر بزنید</span>
          <h2 id="contact-title" className="section-title">
            تماس با ما
          </h2>

          <dl className="details">
            <div className="detail">
              <dt>آدرس</dt>
              <dd>{contact.address}</dd>
            </div>
            <div className="detail">
              <dt>تلفن</dt>
              <dd>
                <a href={contact.phoneHref} dir="ltr">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div className="detail">
              <dt>اینستاگرام</dt>
              <dd>
                <a href={contact.instagramUrl} target="_blank" rel="noreferrer" dir="ltr">
                  {contact.instagram}
                </a>
              </dd>
            </div>
            <div className="detail">
              <dt>ساعات کاری</dt>
              <dd>
                <ul className="hours">
                  {contact.hours.map((entry) => (
                    <li key={entry.days}>
                      <span>{entry.days}</span>
                      <span>{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="booking">
          <span className="section-kicker">نوبت‌گیری</span>
          <h3 className="booking-title">آماده یک ظاهر تازه هستید؟</h3>
          <p className="booking-text">
            در واتساپ به ما پیام بدهید تا صندلی‌تان را رزرو کنیم.
          </p>
          <a
            className="btn btn-primary btn-block"
            href={bookingLink}
            target="_blank"
            rel="noreferrer"
          >
            رزرو نوبت
          </a>

          <a className="map" href={mapLink} target="_blank" rel="noreferrer">
            <span className="map-label">ما را در گوگل مپ پیدا کنید</span>
            <span className="map-address">{contact.address}</span>
            <span className="map-arrow" aria-hidden="true">
              ←
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
