import type { Lang } from "./content";

type Hours = { weekday: [number, number]; weekend: [number, number] };

export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string; // tampilan
  whatsapp: string; // hanya angka, format internasional
  mapQuery: string;
  hours: Hours; // jam dalam format 24 jam; 24 berarti tengah malam
};

/**
 * DATA CONTOH. Alamat, nomor telepon, dan jam buka di bawah ini placeholder
 * untuk keperluan portofolio. Ganti dengan data asli sebelum dipakai sungguhan.
 */
export const branches: Branch[] = [
  {
    id: "margonda",
    name: "Twilight Margonda",
    area: "Depok",
    address: "Jl. Margonda Raya No. 00, Beji, Kota Depok, Jawa Barat",
    phone: "+62 812-0000-0001",
    whatsapp: "628120000001",
    mapQuery: "Jl. Margonda Raya, Depok",
    hours: { weekday: [10, 23], weekend: [10, 24] },
  },
  {
    id: "kemang",
    name: "Twilight Kemang",
    area: "Jakarta Selatan",
    address: "Jl. Kemang Raya No. 00, Mampang Prapatan, Jakarta Selatan",
    phone: "+62 812-0000-0002",
    whatsapp: "628120000002",
    mapQuery: "Jl. Kemang Raya, Jakarta Selatan",
    hours: { weekday: [10, 23], weekend: [10, 24] },
  },
  {
    id: "dago",
    name: "Twilight Dago",
    area: "Bandung",
    address: "Jl. Ir. H. Juanda No. 00, Coblong, Kota Bandung, Jawa Barat",
    phone: "+62 812-0000-0003",
    whatsapp: "628120000003",
    mapQuery: "Jl. Ir. H. Juanda (Dago), Bandung",
    hours: { weekday: [9, 22], weekend: [9, 23] },
  },
  {
    id: "sempur",
    name: "Twilight Sempur",
    area: "Bogor",
    address: "Jl. Sempur No. 00, Bogor Tengah, Kota Bogor, Jawa Barat",
    phone: "+62 812-0000-0004",
    whatsapp: "628120000004",
    mapQuery: "Jl. Sempur, Bogor",
    hours: { weekday: [10, 22], weekend: [10, 23] },
  },
];

export const locationText: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    desc: string;
    hours: string;
    weekday: string;
    weekend: string;
    address: string;
    phone: string;
    directions: string;
    whatsapp: string;
    open: string;
    closed: string;
    mapTitle: string;
    list: string;
  }
> = {
  id: {
    eyebrow: "Lokasi",
    title: "Empat tempat untuk menyambut senja",
    desc: "Pilih cabang terdekat, lalu mampir saat langit mulai berubah warna.",
    hours: "Jam buka",
    weekday: "Sen–Kam",
    weekend: "Jum–Min",
    address: "Alamat",
    phone: "Telepon",
    directions: "Petunjuk arah",
    whatsapp: "WhatsApp",
    open: "Buka",
    closed: "Tutup",
    mapTitle: "Peta lokasi cabang",
    list: "Daftar cabang",
  },
  en: {
    eyebrow: "Locations",
    title: "Four places to welcome the dusk",
    desc: "Pick the branch nearest to you and drop by as the sky starts to change color.",
    hours: "Opening hours",
    weekday: "Mon–Thu",
    weekend: "Fri–Sun",
    address: "Address",
    phone: "Phone",
    directions: "Get directions",
    whatsapp: "WhatsApp",
    open: "Open",
    closed: "Closed",
    mapTitle: "Branch location map",
    list: "Branch list",
  },
};

export function formatHour(h: number, lang: Lang) {
  const hh = String(h === 24 ? 0 : h).padStart(2, "0");
  return lang === "id" ? `${hh}.00` : `${hh}:00`;
}

export function isOpenNow(hours: Hours, now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("weekday"); // Mon, Tue, ...
  const time = Number(get("hour")) + Number(get("minute")) / 60;
  const [open, close] = ["Mon", "Tue", "Wed", "Thu"].includes(day) ? hours.weekday : hours.weekend;

  return time >= open && time < close;
}