import { useState } from "react";
import { Icon, Page, PageBanner, WhatsAppLink } from "./shared";
import "./CustomizeTour.css";

// Places are grouped by area. Each area shows one of our own photos.
const areas = [
  {
    name: "Gilgit-Baltistan",
    photo: "/photos/meadows.webp",
    places: ["Hunza", "Skardu", "Astore", "Rama Meadows", "Khaplu Valley", "Shigar Valley", "Naltar Valley"],
  },
  {
    name: "Mansehra Dist",
    photo: "/photos/hero-lake-sm.webp",
    places: ["Naran Kaghan", "Shogran", "Siri Paye"],
  },
  {
    name: "Swat Dist",
    photo: "/new-year-2027/kalam-river-1600.webp",
    places: ["Kalam", "Mahodand Lake", "Malam Jabba", "Swat Valley"],
  },
  {
    name: "Upper Dir & Chitral Dist",
    photo: "/photos/img-1829-lg.webp",
    places: ["Upper Dir Valley", "Chitral", "Kalash Valley"],
  },
  {
    name: "Neelum, Poonch & Muzaffarabad Dist",
    photo: "/photos/img-1873-lg.webp",
    places: ["Neelum Valley", "Arang Kel", "Ratti Gali Lake", "Banjosa Lake", "Toli Peer", "Leepa Valley"],
  },
];

const BASE_MESSAGE = "Hello Bin Waleed Tours! I want to create a fully customized private tour package.";

function CustomizeTour() {
  const [picked, setPicked] = useState([]);
  const toggle = (place) =>
    setPicked((list) => (list.includes(place) ? list.filter((p) => p !== place) : [...list, place]));

  // The chosen places are added to the WhatsApp message
  const message = picked.length ? `${BASE_MESSAGE}\n\nPlaces I want to visit: ${picked.join(", ")}` : BASE_MESSAGE;

  return (
    <Page>
      <PageBanner title="Customize Your Tour" crumb="Customize Tour" photo="img-0897" position="50% 60%" />

      <section className="custom" aria-labelledby="custom-h">
        <div className="wrap">
          <div className="head" data-show>
            <h2 id="custom-h">Explore Our Customized Tour Service & Gallery</h2>
            <p>Tailor your dream trip with us. Pick your destination or let us build a custom plan for you.</p>
          </div>

          <ul className="areas">
            {areas.map((area) => (
              <li key={area.name} data-show>
                <img src={area.photo} alt="" loading="lazy" decoding="async" />
                <div>
                  <h3>{area.name}</h3>
                  <div className="places">
                    {area.places.map((place) => (
                      <button key={place} type="button" aria-pressed={picked.includes(place)} onClick={() => toggle(place)}>
                        {picked.includes(place) && <Icon name="check" />} {place}
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className={picked.length ? "plan is-picked" : "plan"}>
            <p aria-live="polite">
              <b>{picked.length ? `Your plan: ${picked.length} ${picked.length === 1 ? "place" : "places"}` : "Your plan"}</b>
              <span>{picked.length ? picked.join(", ") : "Tap the places you want to visit"}</span>
            </p>
            <WhatsAppLink text={message}>Create Your Own Custom Tour Plan</WhatsAppLink>
          </div>
        </div>
      </section>
    </Page>
  );
}

export default CustomizeTour;
