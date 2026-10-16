import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/content/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  metadataBase: new URL("https://jeremiasthomaz.com"),
  alternates: { canonical: "/" },
  openGraph: { title:site.title,description:site.description,locale:"pt_BR",type:"website",siteName:site.name,images:[{url:"/og-image.png",width:1200,height:630,alt:"Jeremias Thomaz — Design, movimento e experiências digitais"}] },
  twitter: { card:"summary_large_image",title:site.title,description:site.description,images:["/og-image.png"] },
  robots: { index:true,follow:true },
  icons: { icon:[{url:"/favicon.png",type:"image/png",sizes:"64x64"}],apple:"/apple-touch-icon.png" },
};

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="pt-BR" className={GeistSans.variable}><body>{children}</body></html>;
}
