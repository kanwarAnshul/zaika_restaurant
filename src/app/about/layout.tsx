import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Our Story",
  description: "Discover the heritage of Zaika — from seven generations of royal cooks to Mumbai's finest Indian restaurant. A legacy of culinary excellence since 1987.",
  openGraph: { title: "Our Story | Zaika — The Royal Kitchen", description: "Seven generations of royal Indian culinary heritage." },
};
export default function AboutLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
