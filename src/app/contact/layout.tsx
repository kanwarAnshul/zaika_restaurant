import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact & Location",
  description: "Find us at Breach Candy, Mumbai. Opening hours, phone, email, FAQ, and Google Maps for Zaika — The Royal Kitchen.",
  openGraph: { title: "Contact | Zaika — The Royal Kitchen", description: "Visit us in Mumbai for an unforgettable Indian fine dining experience." },
};
export default function ContactLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
