import type { Metadata } from "next";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu | Twilight Coffee",
  description: "Daftar minuman dan makanan Twilight Coffee, dari signature hingga kopi klasik.",
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string | string[] }>;
}) {
  const { kategori } = await searchParams;
  const value = Array.isArray(kategori) ? kategori[0] : kategori;
  const active = value === "minuman" || value === "makanan" ? value : "semua";

  return <MenuBrowser active={active} />;
}