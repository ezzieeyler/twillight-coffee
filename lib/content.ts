export type Lang = "id" | "en";

const id = {
  nav: {
    home: "Beranda",
    menu: "Menu",
    drinks: "Minuman",
    food: "Makanan",
    story: "Cerita Kami",
    locations: "Lokasi",
    promo: "Promo & Event",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    switchLang: "Ganti bahasa ke English",
  },
  hero: {
    before: "Menaburkan cahaya disaat",
    accent: "senja tiba",
    sub: "nikmati waktumu dengan kopi pilihan kami",
  },
  best: {
    eyebrow: "Menu Andalan",
    title: "Menu Terbaik Kami",
    desc: "Empat racikan khas Twilight Coffee, dari manis gula aren hingga segar jeruk.",
  },
  items: [
    { name: "Evernight", tag: "Manis & Lembut", desc: "Espresso, susu, dan gula aren." },
    { name: "Stargazer", tag: "Segar & Berkilau", desc: "Espresso, air tonik, dan jeruk." },
    { name: "Velvet Dusk", tag: "Pekat & Lembut", desc: "Espresso, susu, dan cokelat gelap." },
    {
      name: "Moonlit Foam",
      tag: "Ringan & Gurih",
      desc: "Cold brew dengan busa vanila dan sedikit garam laut.",
    },
  ],
};

const en: typeof id = {
  nav: {
    home: "Home",
    menu: "Menu",
    drinks: "Drinks",
    food: "Food",
    story: "Our story",
    locations: "Locations",
    promo: "Promotions & Events",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    switchLang: "Switch language to Bahasa Indonesia",
  },
  hero: {
    before: "Scattering light as",
    accent: "twilight falls",
    sub: "enjoy your time with our selected coffee",
  },
  best: {
    eyebrow: "Signature Menu",
    title: "Our Best Menu",
    desc: "Four Twilight Coffee signatures, from palm sugar sweetness to a bright citrus finish.",
  },
  items: [
    { name: "Evernight", tag: "Sweet & Smooth", desc: "Espresso, milk, and palm sugar." },
    { name: "Stargazer", tag: "Crisp & Sparkling", desc: "Espresso, tonic water, and orange." },
    { name: "Velvet Dusk", tag: "Bold & Smooth", desc: "Espresso, milk, and dark chocolate." },
    {
      name: "Moonlit Foam",
      tag: "Light & Savory",
      desc: "Cold brew with vanilla foam and a pinch of sea salt.",
    },
  ],
};

export const content: Record<Lang, typeof id> = { id, en };

export const menuImages = [
  "/images/menu/evernight.jpg",
  "/images/menu/stargazer.jpg",
  "/images/menu/velvet-dusk.jpg",
  "/images/menu/moonlit-foam.jpg",
];

export const icons= {
  twilight: "/images/Icon.png",
}