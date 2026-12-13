import { navLinks, site } from '../data/site.js';

export default function Footer() {
  const { contact } = site;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="logo logo-footer" href="#home">
              {site.name}
            </a>
            <p>Precision cuts, classic styles, modern grooming.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.instagramUrl} target="_blank" rel="noreferrer">
              {contact.instagram}
            </a>
            <span>{contact.address}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
