import type { Metadata } from "next";
import {
  Chelsea_Market,
  Cormorant_Garamond,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const chelseaMarket = Chelsea_Market({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-chelsea",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

const ritualSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ritual",
});

export const metadata: Metadata = {
  title: "Morder Inc | Immersive Mystery Sessions",
  description:
    "In-person, story-driven social deduction experiences for modern teams and unforgettable offsites.",
  metadataBase: new URL("https://morder-inc.com"),
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Morder Inc | Immersive Mystery Sessions",
    description:
      "Bring your team together with cinematic murder-mystery operations, crafted for collaboration and suspense.",
    url: "https://morder-inc.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${grotesk.variable} ${ritualSerif.variable} ${chelseaMarket.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
