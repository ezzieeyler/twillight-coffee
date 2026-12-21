import type { Metadata } from "next";
import { Suspense, type ComponentType } from "react";
export const instant = false;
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

  const MenuBrowserWithActive = MenuBrowser as ComponentType<{
    active: "semua" | "minuman" | "makanan";
  }>;

  return (
      <Suspense fallback={<div className="min-h-svh bg-night" />}>
        <MenuBrowserWithActive active={active} />;
      </Suspense>
  )
}