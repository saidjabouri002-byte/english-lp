import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Roboto_Mono, Work_Sans } from "next/font/google";
import { ready, site } from "@/content/site";
import "./globals.css";

const workSans = Work_Sans({ variable: "--font-work-sans", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  preload: false,
});
const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: "500",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(ready(site.links.site) ?? "http://localhost:3000"),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.brand.name,
    title: site.meta.title,
    description: site.meta.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#002ee9", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${workSans.variable} ${instrumentSerif.variable} ${robotoMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
