import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Reservations",
  description: "Book your table at Zaika — The Royal Kitchen. Easy online reservation for lunch, dinner, or private events. Mumbai's finest Indian dining.",
  openGraph: { title: "Reservations | Zaika — The Royal Kitchen", description: "Book your table at Mumbai's finest Indian restaurant." },
};
export default function ReservationsLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
