// Every tour lives here once. The Home page, the Our Tours page and the
// tour details page all read from this list, so a price is changed in one place.
//   price           solo price per person, in PKR
//   photo           picture on the tour cards
//   cover           wide picture at the top of the tour page (optional)
//   coupleSurcharge added for a couple's private room (5000 if not set)

// Local Tour Images Import
import naranImg from "../tourImg/Naranp.webp";
import swatImg from "../tourImg/swatp.webp";
import kashmirImg from "../tourImg/Kashmirp.webp";
import kumratImg from "../tourImg/kumratp.webp";
import hunzaImg from "../tourImg/hunzap.webp";
import fairyMeadowsImg from "../tourImg/fairymeadowsp.webp";
// skardup.webp has the wrong price printed on it (18,500 instead of 36,000),
// so the version without a price is used until a corrected poster is ready.
import skarduImg from "../tourImg/skardu.webp";
import hunzaSkarduImg from "../tourImg/hunzaskardup.webp";

export const toursData = [
  {
    id: 1,
    slug: "naran-valley",
    name: "Naran Valley",
    days: 3,
    departure: "Departures: Mon & Thu Night",
    photo: { small: "/photos/img-0927-sm.webp", large: "/photos/img-0927-lg.webp" },
    cover: "/photos/hero-lake-lg.webp",
    title: "Naran & Saif-ul-Malook Tour",
    location: "Kaghan Valley, KPK",
    duration: "3 Days / 2 Nights",
    groupSize: "20 - 22 People",
    price: 18500,
    rating: 4.8,
    reviewsCount: 34,
    poster: naranImg,

    // 📄 FIXED: Path corrected to /pdfs/ matching folder structure
    pdfUrl: "/pdfs/3DaysNaranBabusarTop.pdf",

    overview:
      "Explore the scenic beauty of Naran Valley and Kaghan Valley, the legendary Saif-ul-Malook lake, Babusar Top, Gittidas Meadows, and Lulusar Lake.",
    highlights: [
      "Jeep safari to Lake Saif-ul-Malook",
      "Visit to Babusar Top (13,690 ft)",
      "Riverside rafting at Kunhar River",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Islamabad to Naran",
        desc: "Departure via Hazara Motorway.",
      },
      {
        day: "Day 2",
        title: "Saif-ul-Malook & Babusar Top",
        desc: "4x4 Jeep ride to Saif-ul-Malook lake.",
      },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 2,
    slug: "swat-valley",
    name: "Swat Valley",
    days: 3,
    departure: "Departures: Mon & Thu Night",
    photo: { small: "/new-year-2027/kalam-river-640.webp", large: "/new-year-2027/kalam-river-1600.webp" },
    cover: "/new-year-2027/kalam-river-1600.webp",
    title: "Swat & Kalam Valley Tour",
    location: "Swat Valley, KPK",
    duration: "3 Days / 2 Nights",
    groupSize: "20 - 22 People",
    price: 18500,
    rating: 4.9,
    reviewsCount: 29,
    poster: swatImg,

    pdfUrl: "/pdfs/3DaysSwatKalamMalamjabba.pdf",

    overview:
      "Discover Switzerland of the East with lush green valleys, Swat, Kalam, Malam Jabba and Mahodand Lake.",
    highlights: ["Malam Jabba Ski Resort", "Mahodand Lake Jeep Ride"],
    itinerary: [
      {
        day: "Day 1",
        title: "Islamabad to Malam Jabba",
        desc: "Chairlift ride at Malam Jabba.",
      },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 3,
    slug: "kashmir",
    name: "Kashmir",
    days: 3,
    departure: "Departures: Mon & Thu Night",
    photo: { small: "/photos/img-1873-sm.webp", large: "/photos/img-1873-lg.webp" },
    cover: "/photos/hero-village-lg.webp",
    title: "Neelum Valley Kashmir Tour",
    location: "Azad Kashmir",
    duration: "3 Days / 2 Nights",
    price: 18500,
    rating: 4.9,
    reviewsCount: 51,
    poster: kashmirImg,

    pdfUrl: "/pdfs/3DaysKashmir&Arankel.pdf",

    overview:
      "Journey into the heaven on earth featuring Dhani Waterfall, Keran, Sharda, LOC view point and Arang Kel.",
    highlights: ["Chairlift to Arang Kel", "Kutton Waterfall"],
    itinerary: [
      {
        day: "Day 1",
        title: "Islamabad to Kutton",
        desc: "Drive along Neelum River.",
      },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 4,
    slug: "kumrat-jhazbanda",
    name: "Kumrat & Jhazbanda",
    days: 4,
    departure: "Departures: Wed Night",
    photo: { small: "/photos/img-1829-sm.webp", large: "/photos/img-1829-lg.webp" },
    title: "Kumrat Valley & Jhazbanda Meadows",
    location: "Upper Dir, KPK",
    duration: "4 Days / 3 Nights",
    price: 25000,
    rating: 4.7,
    reviewsCount: 22,
    poster: kumratImg,

    // This PDF is not in public/pdfs yet. Add the file, then remove the // below.
    // pdfUrl: "/pdfs/4DaysKumratJhazbanda.pdf",

    overview:
      "Trek into untouched alpine wilderness, Katora Lake and dense pine forests.",
    highlights: ["Kumrat Waterfall", "Jhazbanda Meadows"],
    itinerary: [
      {
        day: "Day 1",
        title: "Islamabad to Thal",
        desc: "Drive to Thal Village.",
      },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 5,
    slug: "hunza-khunjrab-pass",
    name: "Hunza & Khunjrab Pass",
    days: 5,
    departure: "Departures: Tue & Fri Night",
    photo: { small: "/photos/img-1350-sm.webp", large: "/photos/img-1350-lg.webp" },
    title: "Hunza Valley & Khunjerab Pass",
    location: "Hunza, Gilgit-Baltistan",
    duration: "5 Days / 4 Nights",
    price: 29000,
    rating: 5.0,
    reviewsCount: 68,
    poster: hunzaImg,
    coupleSurcharge: 7000,
    pdfUrl: "/pdfs/5DaysHunza&ChinaBoarder.pdf",

    overview:
      "Experience Karakoram Highway, historic forts, Attabad Lake, and Khunjerab Pass.",
    highlights: ["Khunjerab Pass", "Attabad Lake Boating"],
    itinerary: [
      { day: "Day 1", title: "Islamabad to Hunza", desc: "Drive along KKH." },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 6,
    slug: "fairy-meadows",
    name: "Fairy Meadows",
    days: 5,
    departure: "Departures: Tue & Fri Night",
    photo: { small: "/photos/meadows.webp", large: "/photos/meadows.webp" },
    title: "Fairy Meadows & Nanga Parbat",
    location: "Diamer, Gilgit-Baltistan",
    duration: "5 Days / 4 Nights",
    price: 29000,
    rating: 4.9,
    reviewsCount: 45,
    poster: fairyMeadowsImg,
    coupleSurcharge: 7000,
    pdfUrl: "/pdfs/5Days-FairyMeadows,Naran&NangaParbat.pdf",

    overview: "Stand face to face with Nanga Parbat from wooden cabins.",
    highlights: ["Raikot Jeep Safari", "Fairy Meadows Hike"],
    itinerary: [
      { day: "Day 1", title: "Drive to Raikot", desc: "Overnight drive." },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 7,
    slug: "skardu-valley",
    name: "Skardu Valley",
    days: 6,
    departure: "Departures: Thu Night",
    photo: { small: "/photos/img-6577-sm.webp", large: "/photos/img-6577-lg.webp" },
    title: "Skardu Wilderness Expedition",
    location: "Skardu, Gilgit-Baltistan",
    duration: "6 Days / 5 Nights",
    price: 36000,
    rating: 5.0,
    reviewsCount: 38,
    poster: skarduImg,
    coupleSurcharge: 10000,
    // This PDF is not in public/pdfs yet. Add the file, then remove the // below.
    // pdfUrl: "/pdfs/skardu-expedition-itinerary.pdf",

    overview:
      "Discover Shangrila Lake, Shigar Fort, Upper Kachura Lake, Cold Desert, and Deosai Plains.",
    highlights: ["Deosai Plains", "Katpana Cold Desert"],
    itinerary: [
      { day: "Day 1", title: "Islamabad to Skardu", desc: "Scenic drive." },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
  {
    id: 8,
    slug: "hunza-skardu",
    name: "Hunza & Skardu",
    days: 8,
    departure: "Departures: Fri Night",
    photo: { small: "/photos/camp.webp", large: "/photos/camp.webp" },
    title: "Grand Hunza & Skardu Combined Tour",
    location: "Gilgit-Baltistan",
    duration: "8 Days / 7 Nights",
    price: 44000,
    rating: 5.0,
    reviewsCount: 74,
    poster: hunzaSkarduImg,
    coupleSurcharge: 9000,
    pdfUrl: "/pdfs/8DaysHunza&SkarduValley.pdf",

    overview:
      "Discover Shangrila Lake, Shigar Fort, Upper Kachura Lake, Cold Desert, Sheosar Lake, Sadpara Lake, Passu Cones, Hussani Bridge, Deosai Plains, RakaPoshi and Khunjerab Pass.",
    highlights: ["Full Hunza & Skardu tour"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Hunza", desc: "Explore Karimabad." },
    ],
    included: ["Coaster Transport", "Hotel Stay", "Breakfast & Dinner"],
    excluded: ["Jeep charges", "Personal shopping"],
    tourDetails: {
      departures: ["Lahore", "Sahiwal", "Faisalabad", "Islamabad"],
      services: {
        accommodation: "According To Your Package",
        food: "03 Breakfasts & 02 Dinners",
        transportation: "Travel In A GRAND CABIN or Latest Model COASTER",
      },
      importantNotes: [
        "Only Blood Relations And Married Couples Are Allowed To Share a Room.",
        "Carry Your ID Card With You At All Time.",
        "For Further Details See The Attached PDF File",
      ],
    },
  },
];

// A couple pays for two people plus the private room.
export const coupleExtra = (tour) => tour.coupleSurcharge ?? 5000;
export const couplePrice = (tour) => tour.price * 2 + coupleExtra(tour);
