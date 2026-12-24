import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";

// The fonts of the page, in one place so that each is loaded once.
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});
