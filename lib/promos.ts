import type { Lang } from "./content";

type L = Record<Lang, string>;

export type Promo = {
  id: string;
  title: L;
  desc: L;
  date: string;
  image?: string;
  tag?: L;
};


export const promos: Promo[] = [];

export const promoText: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    desc: string;
    emptyTitle: string;
    emptyDesc: string;
    viewMenu: string;
    findLocation: string;
    list: string;
  }
> = {
  id: {
    eyebrow: "Berita Promo",
    title: "Kabar hangat dari Twilight",
    desc: "Promo, menu baru, dan cerita terbaru dari kedai kami akan hadir di sini.",
    emptyTitle: "Belum ada berita promo",
    emptyDesc: "Kami sedang menyiapkan kabar baru. Sambil menunggu, lihat menu kami atau mampir ke cabang terdekat.",
    viewMenu: "Lihat Menu",
    findLocation: "Cari Lokasi",
    list: "Daftar berita promo",
  },
  en: {
    eyebrow: "Promo News",
    title: "Warm news from Twilight",
    desc: "Promotions, new menu items, and the latest stories from our café will appear here.",
    emptyTitle: "No promo news yet",
    emptyDesc: "We are preparing something new. In the meantime, browse our menu or visit the nearest branch.",
    viewMenu: "View Menu",
    findLocation: "Find a Location",
    list: "Promo news list",
  },
};