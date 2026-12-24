// Website photos live in public/photos in two sizes:
//   name-sm.webp  for cards and phones
//   name-lg.webp  for large screens and the full-screen viewer
// The original files are still in src/gallery and src/assets.
export const photoUrl = (name, size = "lg") => `/photos/${name}-${size}.webp`;

// Seven photos on the Home and About pages. "big" is the large tile.
export const homeGallery = [
  { name: "img-4409", alt: "Highland Trails" },
  { name: "img-4440", alt: "Golden Hours", big: true },
  { name: "img-0644", alt: "Mountain Views" },
  { name: "img-2795", alt: "Valley Adventures" },
  { name: "img-2871", alt: "Alpine Lakes" },
  { name: "img-2926", alt: "Camping Nights" },
  { name: "img-4497", alt: "Unforgettable Memories" },
];

// The Gallery page. To add a photo, add its two files to public/photos and its number here.
const numbers = [
  "1873", "0644", "0765", "2937", "0897", "4440", "0927", "1073", "2911", "1078",
  "1098", "1159", "1161", "1219", "2697", "1266", "1350", "1408", "1431", "2615",
  "2670", "2673", "2732", "2736", "2795", "2871", "2904", "2926", "2945", "2956",
  "2959", "4337", "4382", "4385", "4409", "4442", "4497", "4499", "4510", "4532",
  "6482", "6577", "6662", "6723", "6732",
];
const landscape = ["0765", "2697"];

export const galleryPhotos = numbers.map((n) => ({
  name: `img-${n}`,
  alt: "Photo from a Bin Waleed Tours trip",
  wide: landscape.includes(n),
}));
