import type { Lang } from "./content";

export type Category = "minuman" | "makanan";
type L = Record<Lang, string>;

export const groups = {
  signature: { category: "minuman", label: { id: "Signature Twilight", en: "Twilight Signatures" } },
  classic: { category: "minuman", label: { id: "Kopi Klasik", en: "Classic Coffee" } },
  noncoffee: { category: "minuman", label: { id: "Non-Kopi", en: "Non-Coffee" } },
  pastry: { category: "makanan", label: { id: "Pastry & Roti", en: "Pastry & Bread" } },
  plates: { category: "makanan", label: { id: "Camilan & Hidangan", en: "Bites & Plates" } },
} as const satisfies Record<string, { category: Category; label: L }>;

export type GroupKey = keyof typeof groups;

export type MenuItem = {
  name: string;
  price: number;
  group: GroupKey;
  badge?: "best" | "new";
  desc: L;
};

export const menuItems: MenuItem[] = [
  { name: "Evernight", price: 32000, group: "signature", badge: "best", desc: { id: "Espresso, susu, dan gula aren.", en: "Espresso, milk, and palm sugar." } },
  { name: "Stargazer", price: 34000, group: "signature", desc: { id: "Espresso, air tonik, dan jeruk.", en: "Espresso, tonic water, and orange." } },
  { name: "Velvet Dusk", price: 34000, group: "signature", desc: { id: "Espresso, susu, dan cokelat gelap.", en: "Espresso, milk, and dark chocolate." } },
  { name: "Moonlit Foam", price: 36000, group: "signature", badge: "best", desc: { id: "Cold brew dengan busa vanila dan sedikit garam laut.", en: "Cold brew with vanilla foam and a pinch of sea salt." } },

  { name: "Espresso", price: 20000, group: "classic", desc: { id: "Satu shot pekat dengan crema tebal.", en: "A single, concentrated shot with thick crema." } },
  { name: "Americano", price: 24000, group: "classic", desc: { id: "Espresso dengan air panas atau es.", en: "Espresso with hot water or over ice." } },
  { name: "Cappuccino", price: 30000, group: "classic", desc: { id: "Espresso, susu panas, dan busa tebal.", en: "Espresso, steamed milk, and dense foam." } },
  { name: "Cafe Latte", price: 30000, group: "classic", desc: { id: "Espresso dengan susu yang lembut.", en: "Espresso with silky steamed milk." } },
  { name: "V60 Manual Brew", price: 35000, group: "classic", desc: { id: "Seduhan tangan dari biji pilihan hari ini.", en: "Hand-brewed from today's selected beans." } },

  { name: "Blue Hour", price: 30000, group: "noncoffee", badge: "new", desc: { id: "Latte bunga telang yang berubah warna saat bercampur jeruk.", en: "Butterfly pea latte that shifts color with a splash of citrus." } },
  { name: "Moonlit Matcha", price: 33000, group: "noncoffee", desc: { id: "Matcha dengan susu dan sedikit madu.", en: "Matcha with milk and a touch of honey." } },
  { name: "Nightcap", price: 32000, group: "noncoffee", desc: { id: "Cokelat panas dengan kayu manis dan rempah hangat.", en: "Hot chocolate with cinnamon and warm spices." } },
  { name: "Teh Melati Senja", price: 22000, group: "noncoffee", desc: { id: "Teh melati seduh, disajikan panas atau dingin.", en: "Brewed jasmine tea, served hot or iced." } },

  { name: "Croissant Butter", price: 25000, group: "pastry", desc: { id: "Berlapis, renyah di luar, lembut di dalam.", en: "Flaky and crisp outside, soft within." } },
  { name: "Pain au Chocolat", price: 28000, group: "pastry", desc: { id: "Croissant dengan isian cokelat leleh.", en: "Croissant filled with melted chocolate." } },
  { name: "Roti Bakar Kayu Manis", price: 24000, group: "pastry", desc: { id: "Roti tebal dengan mentega dan gula kayu manis.", en: "Thick toast with butter and cinnamon sugar." } },

  { name: "Kentang Goreng Rosemary", price: 26000, group: "plates", desc: { id: "Kentang renyah dengan rosemary dan garam laut.", en: "Crisp fries with rosemary and sea salt." } },
  { name: "Pisang Goreng Madu", price: 22000, group: "plates", desc: { id: "Pisang goreng hangat dengan madu.", en: "Warm fried banana drizzled with honey." } },
  { name: "Nasi Goreng Kampung", price: 38000, group: "plates", badge: "new", desc: { id: "Nasi goreng dengan telur mata sapi dan kerupuk.", en: "Fried rice with a sunny-side egg and crackers." } },
];

export const menuText: Record<
  Lang,
  { eyebrow: string; title: string; desc: string; all: string; drinks: string; food: string; best: string; new: string; filter: string; note: string }
> = {
  id: {
    eyebrow: "Daftar Menu",
    title: "Menu",
    desc: "Dari racikan signature hingga kopi klasik, pilih yang paling cocok dengan suasana hatimu malam ini.",
    all: "Semua",
    drinks: "Minuman",
    food: "Makanan",
    best: "Terlaris",
    new: "Baru",
    filter: "Filter kategori menu",
    note: "Harga dalam Rupiah. Menu dapat berubah sewaktu-waktu.",
  },
  en: {
    eyebrow: "Our Menu",
    title: "Menu",
    desc: "From signature blends to classic coffee, pick whatever suits your mood tonight.",
    all: "All",
    drinks: "Drinks",
    food: "Food",
    best: "Best seller",
    new: "New",
    filter: "Filter menu categories",
    note: "Prices are in Rupiah. Menu may change without notice.",
  },
};

export function formatRupiah(n: number) {
  return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}