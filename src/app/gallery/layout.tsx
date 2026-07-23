import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual journey through Zaika — stunning Indian food photography, restaurant ambiance, kitchen action, and private events.",
  openGraph: { title: "Gallery | Zaika — The Royal Kitchen", description: "Visual journey through Zaika's royal Indian dining." },
};
export default function GalleryLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
