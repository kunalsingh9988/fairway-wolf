import { Anton, Inter, Playfair_Display, Archivo } from "next/font/google";
import "./globals.css";
import "./fw.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-archivo",
});

export const metadata = {
  title: "Fairway Wolf Energy Strips | Cranberry Energy & Focus for Golfers",
  description:
    "Discover Fairway Wolf cranberry energy strips for golfers. Each pocket tin holds 30 dissolving strips with 50 mg of green tea caffeine, L-theanine and vitamin B12.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${playfair.variable} ${archivo.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
