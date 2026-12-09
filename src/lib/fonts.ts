import { Inter, JetBrains_Mono, Noto_Serif_SC, Source_Serif_4 } from "next/font/google";

/* next/font self-hosts the files at build time. Source Serif carries the Latin
 * Claude-like editorial voice; Noto Serif SC keeps Chinese headings in a real
 * serif instead of falling through to the platform sans on minimal Linux
 * systems. CJK webfonts are large, so they are unicode-range sliced by the
 * font service and not preloaded wholesale. */
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  display: "swap",
  preload: false,
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const fontVariables = `${sourceSerif.variable} ${notoSerifSC.variable} ${inter.variable} ${jetbrainsMono.variable}`;
