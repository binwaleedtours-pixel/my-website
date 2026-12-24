// New Year Special 2027 landing page: every tour fact lives here.
// A value of null is NOT confirmed yet. The page then shows "Confirm on WhatsApp"
// in its place. Replace null with the real text to publish it.

import { discountPercent, priceText } from "../config/discount.js";

const IMG = "/new-year-2027";
export const img = (name, w) => `${IMG}/${name}-${w}.webp`;

export const tour = {
  path: "/new-year-special-swat-kalam/",
  seoTitle: "New Year Swat Kalam Tour 2027 | 3 Days Package | Bin Waleed Tours",
  seoDescription: "Celebrate New Year 2027 in the magical valleys of Swat and Kalam with Bin Waleed Tours. 3 Days tour departing 30 December 2026. Solo package PKR 19,500 and couple package PKR 48,000. Book your adventure now!",
  whatsapp: "923028908761",
  phoneLabel: "+92 302 8908761",
  email: "binwaleedtours@gmail.com",
  address: "26 F/F, Quaid Commercial, Near Eiffel Tower, Bahria Town Lahore",
  departureISO: "2026-12-30",
  departure: "30 December 2026",
};

// Original prices. The discount is applied when they are shown.
export const packages = [
  { id: "Solo", name: "Solo package", booking: "Solo booking", price: 19500, note: "For one traveller joining the group" },
  { id: "Couple", name: "Couple package", booking: "Couple booking", price: 48000, note: "For two travellers going together" },
];

// Shown on both price cards.
export const packageDetails = [
  { label: "Hotel and room", value: null },
  { label: "Meals", value: null },
  { label: "Jeep and entry charges", value: null },
];

// Set `point` to e.g. "Thokar Niaz Baig, 9:00 PM" once confirmed.
export const pickups = [
  { city: "Lahore", point: null },
  { city: "Gujranwala", point: null },
  { city: "Gujrat", point: null },
  { city: "Islamabad", point: null },
];

export const whatsappLink = (id) => {
  const pkg = packages.find((p) => p.id === id);
  const offer = pkg && discountPercent > 0 ? ` Price: ${priceText(pkg.price)}.` : "";
  return `https://wa.me/${tour.whatsapp}?text=${encodeURIComponent(
    `Assalamualaikum Bin Waleed Tours! I am interested in your New Year Special Swat Kalam Tour departing on ${tour.departure}. Please share booking details. Package: ${id || "[Solo/Couple]"}.${offer}`
  )}`;
};

export const details = [
  { icon: "peak", label: "Destination", value: "Swat & Kalam" },
  { icon: "calendar", label: "Departure", value: tour.departure },
  { icon: "moon", label: "Duration", value: "3 Days / 2 Nights" },
  { icon: "people", label: "Tour type", value: "Group Adventure" },
  { icon: "bus", label: "Transport", value: "Comfortable Tourist Transport" },
  { icon: "flag", label: "Organizer", value: "Bin Waleed Tours" },
];

export const activities = [
  { id: "fireworks", icon: "spark", title: "Fireworks Celebration", text: "Colour over the mountains as the year turns.", image: "fireworks", alt: "Fireworks bursting above a snow-capped mountain at night" },
  { id: "bonfire", icon: "fire", title: "Bonfire Night", text: "Pull up a chair, warm your hands, stay late.", image: "bonfire", alt: "Travellers sitting around a bonfire on a Bin Waleed Tours trip" },
  { id: "dj", icon: "disc", title: "DJ Night", text: "Music to carry the group to midnight.", image: "dj-night", alt: "A DJ's hand over glowing decks" },
  { id: "cake", icon: "cake", title: "New Year Cake Cutting", text: "The first sweet moment of 2027, shared.", image: "cake", alt: "A cake topped with a lit sparkler" },
  { id: "party", icon: "star", title: "Grand New Year Party", text: "Everyone together for the countdown.", image: "party", alt: "Silhouettes of friends dancing with sparklers at dusk" },
];

// "big", "wide" and "tall" set the tile shape. Tiles fill a 4-column grid (24 cells).
export const gallery = [
  { image: "lake-boats", title: "Boats under snow", place: "Mahodand Lake", alt: "Snow-covered wooden boats on a still lake between white mountains", w: 640, h: 480, size: "big" },
  { image: "malam-jabba-slope", title: "The ski slope", place: "Malam Jabba", alt: "Snow-covered ski slope lined with pines at Malam Jabba", w: 1600, h: 1600 },
  { image: "ushu-forest", title: "Under the giants", place: "Ushu Forest", alt: "Tall snow-dusted trees in Ushu Forest, Kalam", w: 1600, h: 2400, size: "tall" },
  { image: "lake-crowd", title: "A day on the shore", place: "Mahodand Lake", alt: "Visitors lined along a snowy lakeshore below the mountains", w: 640, h: 480 },
  { image: "river-pines", title: "Pines by the river", place: "Swat Kalam", alt: "Dark pines and fresh snow beside a river under heavy clouds", w: 960, h: 540, size: "wide" },
  { image: "lake-winter", title: "Winter silence", place: "Mahodand Lake", alt: "A dark lake curving through a snow-covered valley", w: 960, h: 540, size: "wide" },
  { image: "bonfire", title: "Bonfire on our tour", place: "Bin Waleed Tours", alt: "Travellers around a bonfire on a Bin Waleed Tours trip", w: 1600, h: 2134, size: "tall" },
  { image: "kalam-river", title: "The river in warmer months", place: "Kalam", alt: "Turquoise river running past forest with a snowy peak behind", w: 1600, h: 1034, size: "wide" },
  { image: "malam-jabba-sunset", title: "Last chairlift light", place: "Malam Jabba", alt: "Sunset behind the chairlift at Malam Jabba", w: 1600, h: 1067 },
  { image: "matiltan-river", title: "Meltwater", place: "Matiltan, near Kalam", alt: "A clear stream between snowbanks at Matiltan", w: 1600, h: 1067 },
  { image: "kalam-family-snow", title: "First footprints", place: "Kalam", alt: "A family walking down a snowy slope between pines in Kalam", w: 1600, h: 1067, size: "wide" },
  { image: "swat-snowfall", title: "Snow falling on the river", place: "Swat", alt: "Snow falling over a river and pine forest in Swat", w: 1600, h: 778, size: "wide" },
  { image: "kalam-bridge", title: "The footbridge", place: "Kalam", alt: "A footbridge and blue-roofed hut in the snow at Kalam", w: 1600, h: 1423 },
  { image: "fireworks", title: "New Year atmosphere", place: "Illustrative photo", alt: "Fireworks above a snow-capped mountain at night", w: 1600, h: 900 },
];

export const reasons = [
  { icon: "flag", title: "Professional Tour Management", text: "One team plans the route, the stops and the celebration." },
  { icon: "bus", title: "Comfortable Travel Experience", text: "Tourist transport for the whole group, from pickup to Kalam." },
  { icon: "people", title: "Memorable Group Adventures", text: "Come solo or as a couple and see in the year in good company." },
  { icon: "chat", title: "Friendly Tour Coordination", text: "Ask us anything on WhatsApp before you book." },
  { icon: "peak", title: "Beautiful Travel Destinations", text: "Snowfields, pine forest and mountain rivers on one trip." },
];

const pickupNames = pickups.map((p) => p.city);
export const faqs = [
  { q: "What is the departure date?", a: `The tour departs on ${tour.departure}. The exact departure time is confirmed on WhatsApp when you book.` },
  { q: "What is the tour duration?", a: "3 days and 2 nights." },
  { q: "What are the solo and couple prices?", a: `The solo package is ${priceText(packages[0].price)} and the couple package is ${priceText(packages[1].price)}. Please confirm on WhatsApp what each package covers.` },
  { q: "Where are the pickup locations?", a: `${pickupNames.slice(0, -1).join(", ")} and ${pickupNames.at(-1)}. The exact pickup point and time in your city are confirmed on WhatsApp.` },
  { q: "What activities are included in the New Year celebration?", a: "A DJ night, bonfire night, New Year cake cutting, fireworks celebration and a grand New Year party." },
  { q: "How can I book my seat?", a: "Tap any Book button on this page. WhatsApp opens with your message already written. Send it, and our team replies with the booking details." },
  { q: "What should I bring for the winter tour?", a: "Pack for snow: a warm jacket, thermal layers, gloves, a wool cap, thick socks and waterproof shoes with good grip. Bring your original ID card, any personal medicines and a power bank." },
];
