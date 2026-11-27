import localFont from "next/font/local";
import { Fraunces } from "next/font/google";

export const avigeaFont = localFont({
  src: [
    {
      path: "../../public/fonts/Avigea.ttf",
      style: "normal",
      weight: "400",
    },
    {
      path: "../../public/fonts/Avigea Italic.ttf",
      style: "italic",
      weight: "400",
    },
  ],
});

export const louisGeorgeCafeFont = localFont({
  src: [
    {
      path: "../../public/fonts/Louis George Cafe.ttf",
      style: "normal",
      weight: "400",
    },
  ],
});

export const frauncesFont = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "500", "600", "700"],
  display: "swap",
  variable: "--font-fraunces",
});

// New home design
import { Sora, Inter_Tight, IBM_Plex_Mono } from "next/font/google";

export const soraFont = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-sora" });
export const interTightFont = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--font-inter-tight" });
export const plexMonoFont = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-plex-mono" });
