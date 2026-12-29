import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Lora } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--sans" });
const serif = Lora({ subsets: ["latin"], variable: "--serif" });

const title = "Eldor — One place. Every story.";
const description =
  "A private Android reader for books, PDFs, comics, manga and audiobooks. Try the reader, explore the formats and keep your library on your device.";
const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "eldor-web.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${host}`),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/art/eldor-icon.png", apple: "/art/eldor-icon.png" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Eldor",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#13141c" };

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
