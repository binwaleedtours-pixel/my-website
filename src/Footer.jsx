import { Link } from "react-router-dom";
import { Icon, Ridge, WhatsAppIcon, WhatsAppLink } from "./shared";
import { contact, whatsappUrl } from "./config/contact";
import "./Footer.css";

const ASK = "Hello! I want to inquire about tours.";

function Footer() {
  return (
    <footer className="footer">
      <Ridge color="var(--green-deep)" top />
      <div className="wrap footer-grid">
        <Link to="/" className="footer-logo">
          <img src="/photos/logo-light.webp" alt="Bin Waleed Tours home" width="240" height="240" loading="lazy" />
        </Link>

        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/OurTour">Our Tours</Link></li>
            <li><Link to="/Our_Gallery">Gallery</Link></li>
            <li><Link to="/About">About Us</Link></li>
          </ul>
        </nav>

        <nav aria-label="Support">
          <h2>Support</h2>
          <ul>
            <li><Link to="/Contact_Us">Contact Us</Link></li>
            <li><Link to="/privacypolicy">Privacy Policy</Link></li>
            <li><Link to="/termandconditions">Terms and Conditions</Link></li>
          </ul>
        </nav>

        <div>
          <h2>Get in Touch</h2>
          <ul className="footer-contact">
            <li><Icon name="pin" /> <span>{contact.address}</span></li>
            <li><Icon name="mail" /> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Icon name="phone" /> <a href={`tel:${contact.phones[0]}`}>{contact.phones[0]}</a></li>
            <li><WhatsAppLink text={ASK} className="footer-wa">Chat on WhatsApp</WhatsAppLink></li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-end">
        <p>© 2026 Bin Waleed Tours. All rights reserved. Built for adventurers.</p>
        <p>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
        </p>
      </div>

      <a href={whatsappUrl(ASK)} className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
    </footer>
  );
}

export default Footer;
