import type { Metadata } from "next";
import { PetrBaraAlbum } from "@/components/petr-bara/PetrBaraAlbum";

export const metadata: Metadata = {
  title: "Petr & Bára | Naše svatba · 28. června 2025",
  description: "Svatební album Petra a Báry — 28. června 2025. 100 fotografií z nejkrásnějšího dne.",
  robots: { index: false, follow: false },
};

export default function PetrBaraPage() {
  return <PetrBaraAlbum />;
}
