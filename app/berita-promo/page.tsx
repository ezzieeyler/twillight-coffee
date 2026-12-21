import type { Metadata } from "next";
import PromoPage from "@/components/PromoPage";

export const metadata: Metadata = {
  title: "Berita Promo | Twilight Coffee",
  description: "Promo, menu baru, dan kabar terbaru dari Twilight Coffee.",
};

export default function Page() {
  return <PromoPage />;
}