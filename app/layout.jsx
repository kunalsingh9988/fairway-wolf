import { Anton, Inter, Playfair_Display, Archivo } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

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
  title: "Fairy Wolf — Sleep Strips & Energy Strips — #1 Den-Tested Choice",
  description:
    "Fairy Wolf oral strips. No pills. No powders. No waiting. Melatonin sleep strips, clean energy strips, daily essentials & beauty — dissolved on your tongue in 30 seconds.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${playfair.variable} ${archivo.variable}`}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
