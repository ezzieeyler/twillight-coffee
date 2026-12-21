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
  story: {
    title: "Cuplikan cerita kami",
    subtitle: "Berawal dari suasana yang selalu kami suka.",
    desc: "Ada waktu singkat di penghujung hari, ketika langit berganti warna dan lampu-lampu mulai menyala. Twilight Coffee lahir dari jam itu. Kami ingin punya tempat untuk berhenti sebentar, menyeduh kopi pelan-pelan, dan menikmati malam yang baru dimulai. Setiap cangkir kami racik dari biji pilihan, disajikan hangat, dan ditemani suasana yang membuatmu betah berlama-lama."
  },
  testimonials: {
    eyebrow: "Kata Mereka",
    title: "Cerita dari meja kami",
    list: [
      {
        name: "Emir",
        role: "Pekerja kreatif",
        quote:
          "Evernight jadi langganan setiap pulang kerja. Manisnya gula aren pas, tidak berlebihan. Duduk di dekat jendela sambil melihat langit berganti warna adalah cara terbaik menutup hari.",
      },
      {
        name: "Kairi",
        role: "Mahasiswa",
        quote:
          "Tempat favoritku untuk mengerjakan tugas sampai malam. Lampunya hangat, musiknya pelan, dan Stargazer-nya segar sekali. Rasanya seperti punya ruang sendiri yang tenang.",
      },
      {
        name: "Badai",
        role: "Fotografer",
        quote:
          "Cahaya di sini luar biasa, terutama menjelang senja. Velvet Dusk-nya pekat dan lembut, cocok ditemani buku. Aku sering datang hanya untuk menikmati suasananya.",
      },
      {
        name: "Ali",
        role: "Pekerja lepas",
        quote:
          "Moonlit Foam adalah kejutan yang menyenangkan. Busa vanila dengan sedikit garam laut itu unik dan tidak membosankan. Pelayanannya ramah, dan aku selalu merasa disambut.",
      },
    ],
  },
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
  story: {
    title: "A glimpse of our story",
    subtitle: "It started from a scene we always loved.",
    desc: "There’s a brief moment at the end of the day, when the sky changes color and the lights start to turn on. Twilight Coffee was born from that hour. We wanted a place to pause for a while, brew coffee slowly, and enjoy the night that has just begun. Every cup is crafted from selected beans, served warm, and accompanied by an atmosphere that makes you want to linger."
  },
  testimonials: {
    eyebrow: "What They Say",
    title: "Stories from our tables",
    list: [
      {
        name: "Emir",
        role: "Creative worker",
        quote:
          "Evernight has become my go-to after work. The sweetness of palm sugar is just right, not overwhelming. Sitting by the window and watching the sky change colors is the best way to end the day.",
      },
      {
        name: "Kairi",
        role: "Student",
        quote:
          "My favorite place to work on assignments until late at night. The lights are warm, the music is soft, and the Stargazer is incredibly refreshing. It feels like having my own quiet space.",
      },
      {
        name: "Badai",
        role: "Photographer",
        quote:
          "The light here is amazing, especially at dusk. The Velvet Dusk is bold and smooth, perfect with a book. I often come just to enjoy the atmosphere.",
      },
      {
        name: "Ali",
        role: "Freelancer",
        quote:
          "The Moonlit Foam is a delightful surprise. The vanilla foam with a hint of sea salt is unique and never boring. The service is friendly, and I always feel welcomed.",
      },
    ],
  },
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