import type { Lang } from "./content";

export type StorySection = {
  key: "origin" | "beans";
  label: string;
  heading: string;
  body: string;
};

export type StoryText = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: StorySection[];
  values: { label: string; heading: string; list: { title: string; desc: string }[] };
};

export const storyText: Record<Lang, StoryText> = {
  id: {
    eyebrow: "Cerita Kami",
    title: "Kedai kecil untuk jam di antara senja dan malam",
    intro: "Kami percaya ada waktu yang pantas dinikmati pelan-pelan, dan secangkir kopi hangat membuatnya lebih mudah.",
    sections: [
      {
        key: "origin",
        label: "Asal usul",
        heading: "Bermula dari jam di antara senja dan malam",
        body: "Twilight Coffee lahir dari kebiasaan sederhana: duduk di dekat jendela saat langit berubah warna, dengan secangkir kopi yang masih mengepul. Kami melihat jam itu sering terlewat, tertelan macet, pekerjaan, dan layar ponsel. Jadi kami membuka sebuah kedai kecil untuk mengembalikannya. Lampunya dibuat hangat, kursinya empuk, dan tidak ada yang buru-buru. Di sini, senja adalah alasan untuk berhenti sebentar.",
      },
      {
        key: "beans",
        label: "Sumber biji kopi",
        heading: "Dari kebun Nusantara ke cangkirmu",
        body: "Kami memilih biji dari petani di beberapa daerah penghasil kopi Indonesia, seperti Gayo, Kintamani, dan Flores Bajawa. Tiap daerah punya karakter sendiri: ada yang manis dan berbuah, ada yang pekat dengan nuansa cokelat. Biji disangrai dalam jumlah kecil agar tetap segar, lalu diseduh oleh barista yang mengenal betul karakternya. Setiap bulan kami menampilkan satu biji pilihan di seduhan manual.",
      },
    ],
    values: {
      label: "Nilai kami",
      heading: "Hal yang kami pegang",
      list: [
        { title: "Pelan itu baik", desc: "Satu cangkir yang dinikmati perlahan lebih berarti daripada sepuluh yang diminum sambil lalu." },
        { title: "Hangat untuk semua", desc: "Siapa pun yang datang, sendiri atau bersama, disambut dengan ramah." },
        { title: "Jujur pada bahan", desc: "Biji dan bahan pilihan, tanpa banyak tambahan yang menutupi rasa aslinya." },
        { title: "Rasa yang konsisten", desc: "Setiap cangkir diseduh dengan cara yang sama, agar rasanya tetap sama dari hari ke hari."},
        { title: "Lingkungan yang nyaman", desc: "Kami ingin setiap orang merasa betah, dengan pencahayaan, musik, dan kursi yang membuatmu ingin berlama-lama." },
        { title: "Kopi yang bertanggung jawab", desc: "Kami memilih biji dari petani yang memperhatikan lingkungan dan kesejahteraan pekerjanya, agar kopi yang kamu nikmati juga baik untuk bumi." },
      ],
    },
  },
  en: {
    eyebrow: "Our Story",
    title: "A small café for the hour between dusk and night",
    intro: "We believe some moments deserve to be enjoyed slowly, and a warm cup of coffee makes that easier.",
    sections: [
      {
        key: "origin",
        label: "Our origin",
        heading: "It began in the hour between dusk and night",
        body: "Twilight Coffee grew out of a simple habit: sitting by the window as the sky changes color, with a cup of coffee still steaming. We noticed that hour often slips away, swallowed by traffic, work, and phone screens. So we opened a small café to give it back. The lights are warm, the seats are soft, and nobody is in a rush. Here, dusk is a reason to pause.",
      },
      {
        key: "beans",
        label: "Where our beans come from",
        heading: "From Indonesian farms to your cup",
        body: "We choose beans from farmers across several Indonesian coffee regions, such as Gayo, Kintamani, and Flores Bajawa. Each region has its own character: some are sweet and fruity, others bold with notes of chocolate. The beans are roasted in small batches to stay fresh, then brewed by baristas who know them well. Every month we feature one selected bean as a manual brew.",
      },
    ],
    values: {
      label: "Our values",
      heading: "What we hold close",
      list: [
        { title: "Slow is good", desc: "One cup savored slowly means more than ten drunk in passing." },
        { title: "Warmth for everyone", desc: "Whoever walks in, alone or together, is welcomed kindly." },
        { title: "Honest ingredients", desc: "Carefully chosen beans and ingredients, without extras that hide the real flavor." },
        { title: "Consistent taste", desc: "Every cup is brewed the same way, so it tastes the same day after day." },
        { title: "A comfortable environment", desc: "We want everyone to feel at ease, with lighting, music, and seating that makes you want to linger." },
        { title: "Responsible coffee", desc: "We choose beans from farmers who care for the environment and their workers, so the coffee you enjoy is also good for the planet." },
      ],
    },
  },
};