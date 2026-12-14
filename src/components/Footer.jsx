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
            <p>برش دقیق، استایل کلاسیک، آرایش مدرن.</p>
          </div>

          <nav className="footer-nav" aria-label="منوی پاورقی">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-contact">
            <a href={contact.phoneHref} dir="ltr">
              {contact.phone}
            </a>
            <a href={contact.instagramUrl} target="_blank" rel="noreferrer" dir="ltr">
              {contact.instagram}
            </a>
            <span>{contact.address}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. تمامی حقوق محفوظ است.</span>
          <a href="#home">بازگشت به بالا ↑</a>
        </div>
      </div>
    </footer>
  );
}
