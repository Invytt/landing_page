import localFont from "next/font/local";

/** The app's face: Inter, regular and medium, upright and italic. */
export const inter = localFont({
  src: [
    { path: "../../app/fonts/home/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../app/fonts/home/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../app/fonts/home/Inter-Italic.woff2", weight: "400", style: "italic" },
    { path: "../../app/fonts/home/Inter-MediumItalic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--f-inter",
  display: "swap",
});
