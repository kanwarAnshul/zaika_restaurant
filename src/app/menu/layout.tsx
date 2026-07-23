import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Menu",
  description: "Explore our extensive menu of royal Indian cuisine — snacks, breakfast, lunch thalis, dinner mains, breads, desserts, and handcrafted drinks. Each dish a journey through Mughal courts.",
  openGraph: { title: "Menu | Zaika — The Royal Kitchen", description: "Royal Indian cuisine menu — from street food to fine dining." },
};
export default function MenuLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
