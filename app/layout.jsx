import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-500.woff2", weight: "500" },
    { path: "./fonts/poppins-600.woff2", weight: "600" },
  ],
  variable: "--font",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Smart Donkey: life skills school didn't teach you", template: "%s | Smart Donkey" },
  description: "Smart Donkey teaches what matters in life: personal finance, communication and physical health. Free videos in order, with one small task after each.",
  applicationName: "Smart Donkey",
  authors: [{ name: "Faizanahmed Saiyed", url: "https://faizansaiyed.in" }],
  openGraph: { siteName: "Smart Donkey", type: "website", locale: "en_IN", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0d0f24", colorScheme: "dark" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
