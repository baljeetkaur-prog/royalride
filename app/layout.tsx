// app/layout.tsx
import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarFooterWrapper from "./components/NavbarFooterWrapper";
import FloatingButtons from "./components/FloatingButtons";
import ClientProvider from "./components/ClientProvider"; 
import "./book-ride/BookRide.css";   

export const metadata: Metadata = {
  metadataBase: new URL("https://www.royalride.at"),

  title: "Royal Ride – Premium Airport Transfers & Luxury City Travel",

  description:
    "Experience seamless luxury with Royal Ride. Professional drivers, elegant vehicles, and on-time service for airport transfers, city rides, and special occasions.",

  keywords: [
    "Luxury Car Rental",
    "Airport Transfer",
    "City Travel",
    "Premium Transportation",
    "Chauffeur Service",
    "Royal Ride"
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Royal Ride – Premium Airport Transfers & Luxury City Travel",
    description:
      "Luxury airport transfers and premium city rides with professional chauffeurs.",
    url: "https://www.royalride.at",
    siteName: "Royal Ride",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Royal Ride – Premium Airport Transfers & Luxury City Travel",
    description:
      "Luxury airport transfers and premium city rides with professional chauffeurs.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientProvider>
          <NavbarFooterWrapper>
            <FloatingButtons />
            {children}
          </NavbarFooterWrapper>
        </ClientProvider>
      </body>
    </html>
  );
}