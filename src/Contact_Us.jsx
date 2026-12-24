import { useState } from "react";
import { contact, whatsappUrl } from "./config/contact";
import { Icon, Page, PageBanner, WhatsAppIcon } from "./shared";
import "./Contact.css";

const destinations = [
  "Hunza Valley", "Skardu Valley", "Fairy Meadows", "Swat Valley", "Naran Valley",
  "Kashmir", "Kumrat Jhazbanda", "Astor Minimerg", "Custom Private Tour",
];

function Contact_Us() {
  const [form, setForm] = useState({ name: "", phone: "", destination: "", message: "" });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = [
      "Hello Bin Waleed Tours!",
      "",
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Destination:* ${form.destination}`,
      `*Message:* ${form.message}`,
    ].join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener");
  };

  return (
    <Page>
      <PageBanner title="Contact Us" photo="river" position="50% 70%" />

      <section className="contact" id="contact" aria-labelledby="contact-h">
        <div className="wrap contact-grid">
          <div>
            <h2 id="contact-h" data-show>Get In Touch With Us</h2>
            <p className="contact-lead" data-show>Have questions about our upcoming tours or want a customized plan? Reach out to our trip advisors.</p>

            <h3 data-show>Contact Information</h3>
            <p data-show>Plan your next adventure with Bin Waleed Tours today.</p>
            <ul className="contact-list">
              <li data-show><Icon name="pin" /><div><b>Office Location</b><p>{contact.address}</p><p>{contact.address2}</p></div></li>
              <li data-show><Icon name="phone" /><div><b>Phone / WhatsApp</b>{contact.phones.map((p) => <p key={p}><a href={`tel:${p}`}>{p}</a></p>)}</div></li>
              <li data-show><Icon name="mail" /><div><b>Email Address</b><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p></div></li>
              <li data-show><Icon name="clock" /><div><b>Working Hours</b><p>Mon - Sat: 10:00 AM - 8:00 PM</p></div></li>
            </ul>

            <h3 data-show>Follow Our Journeys</h3>
            <p className="contact-social" data-show>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            </p>
          </div>

          <form className="pass contact-form" onSubmit={submit} data-show>
            <label className="field">
              <span>Full Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Enter your name" required value={form.name} onChange={change} />
            </label>
            <label className="field">
              <span>Phone / WhatsApp Number</span>
              <input type="tel" name="phone" autoComplete="tel" placeholder="03xx xxxxxxx" required value={form.phone} onChange={change} />
            </label>
            <label className="field">
              <span>Interested Destination</span>
              <select name="destination" required value={form.destination} onChange={change}>
                <option value="">Select Destination</option>
                {destinations.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Your Message</span>
              <textarea name="message" rows="5" placeholder="Tell us about total travelers or trip dates..." value={form.message} onChange={change} />
            </label>
            <button type="submit" className="btn btn-wa"><WhatsAppIcon /> Send Inquiry on WhatsApp</button>
          </form>
        </div>

        <div className="wrap contact-map" data-show>
          <iframe
            title="Bin Waleed Tours Location"
            src="https://www.google.com/maps?q=26+F%2FF,+Quaid+Commercial,+Near+Eiffel+Tower,+Bahria+Town,+Lahore&output=embed&z=15"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </Page>
  );
}

export default Contact_Us;
