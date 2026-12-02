import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--f-body" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--f-head" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Matric Map: work out your APS and your next steps", template: `%s | ${SITE.name}` },
  description: "Enter your matric marks, see your APS out of 42, and find out what to do on results day and after. Free and unofficial.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ad = process.env.NEXT_PUBLIC_ADSENSE_ID;
  return (
    <html lang="en-ZA" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        {children}
        <footer className="w">Unofficial guide. Not affiliated with any university or government body. Always confirm requirements and dates with the institution.</footer>
        {ad && <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ad}`} crossOrigin="anonymous" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
