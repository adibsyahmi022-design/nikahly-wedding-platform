export type TemplateItem = {
  id: string;
  name: string;
  slug: string;
  style: string;
  category: string;
  price: number;
  featured?: boolean;
  new?: boolean;
  premium?: boolean;
  palette: {
    background: string;
    card: string;
    accent: string;
    text: string;
    muted: string;
  };
  description: string;
  badge: string;
};

export const brandConfig = {
  name: "NIKAHLY",
  tagline: "Beautiful Invitations for Beautiful Beginnings.",
  accent: "#826B58",
};

export const templateFilters = [
  "ALL",
  "MINIMAL",
  "FLORAL",
  "MODERN",
  "TRADITIONAL",
  "ISLAMIC",
  "EDITORIAL",
  "BOTANICAL",
  "LUXURY",
  "DARK",
  "LIGHT",
];

export const templates: TemplateItem[] = [
  {
    id: "luna",
    name: "LUNA",
    slug: "luna",
    style: "Cream / Editorial",
    category: "Modern Minimal",
    price: 59,
    featured: true,
    new: true,
    palette: {
      background: "#f7f1ea",
      card: "#efe1d2",
      accent: "#a67c5d",
      text: "#2c241f",
      muted: "#756a60",
    },
    description: "Editorial romance with a warm cream palette and refined modern details.",
    badge: "NEW",
  },
  {
    id: "seri",
    name: "SERI",
    slug: "seri",
    style: "Malay Heritage",
    category: "Traditional",
    price: 69,
    featured: true,
    premium: true,
    palette: {
      background: "#f0e7dc",
      card: "#d8c4a8",
      accent: "#7c5a3e",
      text: "#2b231e",
      muted: "#6c5d4d",
    },
    description: "A graceful Malay-inspired invitation with timeless warmth and elegance.",
    badge: "POPULAR",
  },
  {
    id: "amara",
    name: "AMARA",
    slug: "amara",
    style: "Soft Botanical",
    category: "Botanical",
    price: 79,
    palette: {
      background: "#f6f1eb",
      card: "#e8d9d0",
      accent: "#a58275",
      text: "#2d2927",
      muted: "#736764",
    },
    description: "Fresh botanical textures with a gentle romantic softness.",
    badge: "PREMIUM",
  },
  {
    id: "noir",
    name: "NOIR",
    slug: "noir",
    style: "Black & Champagne",
    category: "Luxury",
    price: 89,
    premium: true,
    palette: {
      background: "#1f1b1a",
      card: "#3b332f",
      accent: "#c2a06d",
      text: "#f4efe9",
      muted: "#d0c5b7",
    },
    description: "Dark, dramatic and polished for a luxurious evening celebration.",
    badge: "LUXURY",
  },
  {
    id: "zahra",
    name: "ZAHRA",
    slug: "zahra",
    style: "Islamic Geometric",
    category: "Islamic",
    price: 72,
    palette: {
      background: "#f3efe7",
      card: "#e5dcc6",
      accent: "#8b775a",
      text: "#1f1c1a",
      muted: "#5f544b",
    },
    description: "Elegant geometry and warm neutrals inspired by refined traditional forms.",
    badge: "NEW",
  },
  {
    id: "sage",
    name: "SAGE",
    slug: "sage",
    style: "Sage Green Minimal",
    category: "Minimal",
    price: 59,
    featured: true,
    palette: {
      background: "#edf1ea",
      card: "#dfe7df",
      accent: "#7c8e77",
      text: "#212822",
      muted: "#62725f",
    },
    description: "A clean and calming design with gentle green undertones.",
    badge: "POPULAR",
  },
  {
    id: "aurelia",
    name: "AURELIA",
    slug: "aurelia",
    style: "Warm Gold Luxury",
    category: "Luxury",
    price: 99,
    premium: true,
    palette: {
      background: "#f3ebdf",
      card: "#e8d8ba",
      accent: "#b2884a",
      text: "#2a231d",
      muted: "#746759",
    },
    description: "Golden details and rich editorial composition for grand celebrations.",
    badge: "PREMIUM",
  },
  {
    id: "mawar",
    name: "MAWAR",
    slug: "mawar",
    style: "Malay Floral",
    category: "Floral",
    price: 64,
    palette: {
      background: "#f5efe8",
      card: "#ead7d1",
      accent: "#98706c",
      text: "#2b2423",
      muted: "#736562",
    },
    description: "Soft floral storytelling shaped for warm, heartfelt celebrations.",
    badge: "POPULAR",
  },
  {
    id: "mono",
    name: "MONO",
    slug: "mono",
    style: "Black & White Editorial",
    category: "Editorial",
    price: 62,
    palette: {
      background: "#f4f2f0",
      card: "#ded9d5",
      accent: "#45413f",
      text: "#181613",
      muted: "#635b57",
    },
    description: "Minimal monochrome elegance with a modern gallery-inspired feel.",
    badge: "NEW",
  },
  {
    id: "nusa",
    name: "NUSA",
    slug: "nusa",
    style: "Terracotta / Nusantara",
    category: "Traditional",
    price: 66,
    palette: {
      background: "#f7efe8",
      card: "#ebd5c2",
      accent: "#b26443",
      text: "#2c241f",
      muted: "#795d4e",
    },
    description: "Earthy tones and artisanal warmth inspired by cultural heritage.",
    badge: "POPULAR",
  },
  {
    id: "ivory",
    name: "IVORY",
    slug: "ivory",
    style: "Classic Minimal",
    category: "Minimal",
    price: 54,
    palette: {
      background: "#f8f5f2",
      card: "#efe9e4",
      accent: "#7a6a5d",
      text: "#292420",
      muted: "#7a726b",
    },
    description: "Clean white space and soft contrast for a timeless ceremony aesthetic.",
    badge: "NEW",
  },
  {
    id: "celeste",
    name: "CELESTE",
    slug: "celeste",
    style: "Dusty Blue Elegant",
    category: "Modern",
    price: 71,
    palette: {
      background: "#edf1f4",
      card: "#dfe5ea",
      accent: "#6d7d8b",
      text: "#22272c",
      muted: "#5f6971",
    },
    description: "A refined blue-grey look with soft romance and editorial balance.",
    badge: "POPULAR",
  },
];

export const featuredTemplates = templates.filter((template) => template.featured);

export const pricingPlans = [
  {
    name: "DIGITAL ESSENTIAL",
    price: 39,
    description: "Beautiful digital stationery for intimate celebrations.",
    includes: ["Digital invitation", "Maps", "Countdown", "Schedule", "Sharing"],
  },
  {
    name: "DIGITAL RSVP",
    price: 59,
    description: "Everything in Essential, with RSVP and guest management.",
    includes: ["Everything above", "RSVP", "Guest wishes", "Dashboard", "Gallery", "Music"],
    popular: true,
  },
  {
    name: "DIGITAL PREMIUM",
    price: 89,
    description: "For couples who want premium customization and priority support.",
    includes: ["Everything above", "Custom domain option", "Advanced customization", "Extra gallery photos", "Priority support"],
  },
];

export const faqItems = [
  "Apa itu kad kahwin digital?",
  "Bagaimana RSVP berfungsi?",
  "Boleh ubah design selepas pembayaran?",
  "Berapa lama jemputan aktif?",
  "Boleh tambah lagu sendiri?",
  "Boleh guna Waze dan Google Maps?",
  "Bagaimana tetamu RSVP?",
  "Boleh tengok jumlah tetamu?",
  "Boleh ubah gambar kemudian?",
  "Ada versi Bahasa Melayu dan English?",
];

export const homepageMetrics = [
  { value: "5,000+", label: "Invitations Created" },
  { value: "50,000+", label: "RSVP Responses" },
  { value: "13", label: "States Reached" },
];
