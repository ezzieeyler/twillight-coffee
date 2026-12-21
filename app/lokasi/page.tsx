import type { Metadata } from "next";
import LocationsPage from "@/components/LocationsPage";

export const metadata: Metadata = {
  title: "Lokasi | Twilight Coffee",
  description: "Temukan empat cabang Twilight Coffee di Depok, Jakarta Selatan, Bandung, dan Bogor.",
};

export default function Page() {
  return <LocationsPage />;
}