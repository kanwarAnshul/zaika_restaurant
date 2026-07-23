import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "The Experience",
  description: "Discover our exclusive dining experiences — private dining, Tandoor Theatre, Royal Thali, Chai Lounge, Masala Room, and premium events at Zaika.",
  openGraph: { title: "The Experience | Zaika — The Royal Kitchen", description: "Exclusive Indian dining experiences beyond ordinary." },
};
export default function ExperienceLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
