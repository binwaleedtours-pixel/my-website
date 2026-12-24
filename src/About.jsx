import Gallery from "./Gallery";
import { Icon, Page, PageBanner, Photo } from "./shared";
import "./AboutPage.css";

const stats = [
  { value: "100%", label: "Tailored Itineraries" },
  { value: "FBR & LCCI", label: "Fully Registered Business" },
  { value: "Northern", label: "Pakistan Specialists" },
];

const leaders = [
  {
    photo: "founder",
    name: "Waleed Chaudhry",
    role: "Founder & Director",
    message: "With a deep passion for travel and exploration, I founded Bin Waleed Tours with the vision of building a trusted tourism brand that connects people directly with the breathtaking natural beauty of Pakistan. Our goal remains focused on top-tier quality experiences and absolute customer satisfaction.",
  },
  {
    photo: "ceo",
    name: "Shakaib Ali",
    role: "Chief Executive Officer",
    message: "As CEO, I contribute my leadership, vision, and operational expertise to the continuous development of Bin Waleed Tours. We prioritize robust service standards, seamless transport, and curated itineraries to ensure every expedition is safe, comfortable, and memorable.",
  },
];

const registrations = [
  { title: "FBR Registered", text: "Registered with the Federal Board of Revenue (FBR) ensuring full financial compliance and legal transparency.", number: "NTN No.: 6808587-0" },
  { title: "LCCI Member", text: "Proud member of the Lahore Chamber of Commerce & Industry (LCCI).", number: "Membership No.: 142915-A" },
];

function About() {
  return (
    <Page>
      <PageBanner title="About Us" photo="img-2697" wide position="50% 38%" />

      <section className="intro" aria-labelledby="intro-h">
        <div className="wrap">
          <div className="intro-grid">
            <div>
              <span className="label" data-show>Explore Pakistan Like Never Before</span>
              <h2 id="intro-h" data-show>About Bin{"\u00a0"}Waleed Tours</h2>
            </div>
            <div className="intro-text">
              <p data-show><strong>Bin Waleed Tours</strong> is a registered Pakistan-based tourism company built with a passion for travel, exploration, and creating unforgettable experiences. We believe that travel is more than just visiting a destination; it is about discovering new places, experiencing different cultures, building connections, and creating memories that stay with you for a lifetime.</p>
              <p data-show>From the majestic peaks of Hunza and Skardu to the scenic valleys of Kashmir, Naran Kaghan, and Swat Kalam, we aim to make every journey comfortable, exciting, and meaningful for individuals, couples, families, friends, and groups.</p>
            </div>
          </div>
          <ul className="stats intro-stats">
            {stats.map((s) => <li key={s.label} data-show><b>{s.value}</b>{s.label}</li>)}
          </ul>
        </div>
      </section>

      <section className="aims" aria-label="Our mission and vision">
        <Photo name="img-2937" sizes="100vw" className="aims-photo" data-drift="" />
        <div className="wrap aims-grid">
          <div data-show>
            <Icon name="target" />
            <h2>Our Mission</h2>
            <p>To make travel easier, more enjoyable, and more memorable. We are committed to providing thoughtfully planned tours, reliable services, comfortable travel, and experiences that allow our guests to focus on what truly matters—enjoying the journey.</p>
          </div>
          <div data-show>
            <Icon name="peak" />
            <h2>Our Vision</h2>
            <p>To build Bin Waleed Tours into a trusted and recognized tourism brand, known for quality travel experiences, responsible tourism, and a genuine passion for showcasing the beauty of Pakistan to travelers worldwide.</p>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="team-h">
        <div className="wrap">
          <div className="head" data-show>
            <h2 id="team-h">Our Leadership</h2>
            <p>Guiding visionaries dedicated to delivering exceptional travel experiences across Pakistan.</p>
          </div>
          {leaders.map((l) => (
            <article className="leader" key={l.name}>
              <img src={`/photos/${l.photo}.webp`} alt={`${l.name}, ${l.role}`} width="320" height="360" loading="lazy" data-show="photo" />
              <div data-show>
                <blockquote>“{l.message}”</blockquote>
                <h3>{l.name}</h3>
                <p>{l.role}, Bin Waleed Tours</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band band-sand" aria-labelledby="reg-h">
        <div className="wrap">
          <div className="head" data-show>
            <h2 id="reg-h">Our Registrations & Credentials</h2>
            <p>Operating as a formal, accountable, and trusted tourism enterprise.</p>
          </div>
          <div className="regs">
            {registrations.map((r) => (
              <article key={r.title} data-show>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <b>{r.number}</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Gallery />
    </Page>
  );
}

export default About;
