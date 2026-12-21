import type { Metadata } from "next";
import StoryPage from "@/components/StoryPage";

export const metadata: Metadata = {
  title: "Cerita Kami | Twilight Coffee",
  description:
    "Asal usul Twilight Coffee, sumber biji kopi dari kebun Nusantara, dan nilai-nilai yang kami pegang.",
};

export default function Page() {
  return <StoryPage />;
}