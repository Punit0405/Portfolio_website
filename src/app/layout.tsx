import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { site } from "@/data";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `${site.name} | ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: site.description,
  openGraph: { title, description: site.description, type: "website" },
};

/** Runs before first paint so the saved theme never flashes. */
const setup = `(function(){var c=document.documentElement.classList;c.add("js");var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light")c.add("dark")})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [c1, c2, c3] = site.colors;
  const colors = { "--c1": c1, "--c2": c2, "--c3": c3 } as React.CSSProperties;

  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`} style={colors} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setup }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
