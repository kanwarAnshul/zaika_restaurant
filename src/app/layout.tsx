import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DemoBanner from "../components/DemoBanner";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zaikatheroyalkitchen.com"),
  title: {
    template: "%s | Zaika — The Royal Kitchen",
    default: "Zaika — The Royal Kitchen | Fine Indian Dining",
  },
  description:
    "Experience the grandeur of royal Indian cuisine at Zaika. An exclusive fine dining destination where Mughal-era recipes meet modern culinary artistry. Reserve your table today.",
  keywords: [
    "Indian fine dining",
    "luxury Indian restaurant",
    "Mughlai cuisine",
    "royal Indian food",
    "best Indian restaurant",
    "tandoori cuisine",
    "biryani restaurant",
    "private dining India",
    "Indian chef tasting menu",
    "restaurant reservation Mumbai",
    "fine dining Delhi",
    "luxury dining experience",
  ],
  openGraph: {
    title: "Zaika — The Royal Kitchen | Fine Indian Dining",
    description:
      "Experience the grandeur of royal Indian cuisine at Zaika. Where Mughal-era recipes meet modern culinary artistry.",
    type: "website",
    locale: "en_IN",
    siteName: "Zaika — The Royal Kitchen",
    images: [
      {
        url: "/og-image.jpg",
        width: 1920,
        height: 1080,
        alt: "Zaika Restaurant — Royal Indian Fine Dining Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaika — The Royal Kitchen | Fine Indian Dining",
    description:
      "Experience the grandeur of royal Indian cuisine at Zaika.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.zaikatheroyalkitchen.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-primary text-cream font-montserrat">
        <DemoBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
