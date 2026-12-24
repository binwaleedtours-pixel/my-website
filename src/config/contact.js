// Phone, email, address and social links used across the website.
export const contact = {
  whatsapp: "923028908761",
  phones: ["+923028908761", "+923157764146"],
  email: "binwaleedtours@gmail.com",
  address: "26 F/F, Quaid Commercial, Near Eiffel Tower, Bahria Town Lahore",
  address2: "37AC E-Block Muhafiz Town, Lahore",
  facebook: "https://www.facebook.com/binwaleedtours",
  instagram: "https://www.instagram.com/binwaleedtours/",
  tiktok: "https://www.tiktok.com/@binwaleedtours",
};

// Link that opens WhatsApp with a message already written.
export const whatsappUrl = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
