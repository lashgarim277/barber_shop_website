import { bookingLink, mapLink, site } from '../data/site.js';

const { contact } = site;

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="section-kicker">Visit us</span>
          <h2 id="contact-title" className="section-title">
            Contact us
          </h2>

          <dl className="details">
            <div className="detail">
              <dt>Address</dt>
              <dd>{contact.address}</dd>
            </div>
            <div className="detail">
              <dt>Phone</dt>
              <dd>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </dd>
            </div>
            <div className="detail">
              <dt>Instagram</dt>
              <dd>
                <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
                  {contact.instagram}
                </a>
              </dd>
            </div>
            <div className="detail">
              <dt>Opening hours</dt>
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
          <span className="section-kicker">Booking</span>
          <h3 className="booking-title">Ready for a fresh cut?</h3>
          <p className="booking-text">
            Message us on WhatsApp and we’ll lock in your chair.
          </p>
          <a
            className="btn btn-primary btn-block"
            href={bookingLink}
            target="_blank"
            rel="noreferrer"
          >
            Book an appointment
          </a>

          <a className="map" href={mapLink} target="_blank" rel="noreferrer">
            <span className="map-label">Find us on Google Maps</span>
            <span className="map-address">{contact.address}</span>
            <span className="map-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
