// ============================================================
// Product & content data
// ============================================================

export const novelties = [
  { name: "DIAMOND 45", price: "7,800.00", dial: "#1c1c1c", diamond: true, k: "a" },
  { name: "DIAMOND 12", price: "5,800.00", dial: "#111", diamond: true, k: "b" },
  { name: "DIAMOND 45", price: "7,800.00", dial: "#8f1f28", diamond: true, k: "c" },
  { name: "DIAMOND 12", price: "5,800.00", dial: "#2fa9bd", diamond: true, k: "d" },
  { name: "DIAMOND 45", price: "7,800.00", dial: "#165c34", diamond: true, k: "e" },
  { name: "DIAMOND 12", price: "5,800.00", dial: "#1c2f63", diamond: true, k: "f" },
];

export const trio = [
  { name: "DIAMOND 12", price: "9,000.00", dial: "#e9e9e9", k: "t1" },
  { name: "DIAMOND 12", price: "9,000.00", dial: "#123d1e", k: "t2" },
  { name: "DIAMOND 12", price: "9,000.00", dial: "#141414", k: "t3" },
  { name: "DIAMOND 12", price: "9,000.00", dial: "#1c2f63", k: "t4" },
];

export const newcol = [
  { name: "Alvia Watch", price: "2,750.00", dial: "#d9d9d9", diamond: true, k: "n1" },
  { name: "Aqua Prime Watch", price: "1,960.00", dial: "#38c6d8", k: "n2" },
  { name: "CL 101 Ultrathin", stock: false, dial: "#0f6b3a", k: "n3" },
  { name: "Aurora Arabic Watch", price: "1,960.00", dial: "#efefef", k: "n4" },
  { name: "Aurora Arabic Watch", price: "1,960.00", dial: "#f2f2f2", k: "n5" },
  { name: "Salta Edition Women's Watch", stock: false, dial: "#f4f4f4", k: "n6" },
];

export const featured = [
  { name: "Zenith Wave Watch", price: "2,400.00", dial: "#efefef", k: "f1" },
  { name: "Stratos Watch", price: "2,430.00", old: "2,700.00", dial: "#16224a", k: "f2" },
  { name: "Neptune Latin Watch", price: "2,540.00", dial: "#37b7cc", k: "f3" },
  { name: "Lunar Frost Watch", price: "2,700.00", dial: "#bcd0e0", k: "f4" },
  { name: "Azura Titan Watch", price: "2,430.00", old: "2,700.00", dial: "#141414", k: "f5" },
  { name: "Azura Titan Watch", price: "2,430.00", old: "2,700.00", dial: "#4a4a4a", k: "f6" },
];

export const galData = [
  { dial: "#141414", k: "g1" },
  { dial: "#f0f0f0", k: "g2" },
  { dial: "#2fb0c4", k: "g3" },
  { dial: "#2b2b2b", k: "g4" },
  { dial: "#e8e8e8", k: "g5" },
];

// ---- listing pages ----
export const menWatches = [
  "#2fb0c4", "#16224a", "#141414", "#4a4a4a",
  "#8f1f28", "#123d1e", "#1c2f63", "#2b2b2b",
  "#37b7cc", "#efefef", "#6b1f2a", "#0f6b3a",
].map((dial, i) => ({ name: "DIAMOND 12", price: "5,800.00", dial, k: "p" + i }));

export const perfumes = [
  { name: "Elite Women's Perfume", price: "180.00", variant: "panel", front: "#f4f4f4", accent: "#5bb7d6", title: "ELITE", textLight: false },
  { name: "Spark Perfume", price: "520.00", variant: "solid", front: "#ec6a1f", title: "SPARK", textLight: true },
  { name: "Imperial Men's Perfume", price: "180.00", variant: "stripe", front: "#f4f4f4", title: "IMPERIAL", textLight: false },
  { name: "Oud Satian Perfume", price: "520.00", variant: "solid", front: "#ec6a1f", title: "OUD SATIAN", textLight: true },
  { name: "Mqueen Perfume", price: "520.00", variant: "solid", front: "#e8801f", title: "MQUEEN", textLight: true },
  { name: "Noir Intense", price: "180.00", variant: "stripe", front: "#f0f0f0", title: "NOIR", textLight: false },
];

export const sideCategories = [
  "All Products", "Cosmetics Accessories", "Accessories", "Bangles Gold Plated",
  "Damask Collection", "Diamon 12", "Diamond Collection", "Diamond Watches",
  "Gold Plated Sets", "Limited Edition", "Men Watches", "New Arrival",
  "Pen", "Perfumes", "Women Watches",
];

export const navLinks = [
  { label: "HOME", href: "/" },
  {
    label: "WATCHES", href: "/men-watches",
    sub: ["New Arrival", "Diamond Collection", "Women Watches", "Men Watches", "Damask Watches", "Limited Edition"],
  },
  { label: "PERFUME", href: "/perfumes" },
  {
    label: "ACCESSORIES", href: "#",
    sub: ["Diamond Collection", "Limited Edition", "Bangles Gold Plated", "Gold Plated Sets"],
  },
  { label: "PEN", href: "#" },
  { label: "More", href: "#" },
];
