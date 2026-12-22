import type { Metadata } from "next";
import { Caveat, Instrument_Serif, Inter, Silkscreen } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--f-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const sans = Inter({ variable: "--f-sans", subsets: ["latin"] });
const hand = Caveat({
  variable: "--f-hand",
  subsets: ["latin"],
  weight: ["600", "700"],
});
const pixel = Silkscreen({
  variable: "--f-pixel",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "pinbox · Hoy",
  description: "Registra tus hábitos diarios y gana pines coleccionables.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${serif.variable} ${sans.variable} ${hand.variable} ${pixel.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
