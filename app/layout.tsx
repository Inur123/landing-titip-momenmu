import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "titip.moment | Wedding Content Creator Magetan — Video Pernikahan Estetik",
  description:
    "Jasa Wedding Content Creator (WCC) profesional di Magetan, Jawa Timur. Paket mulai 150K — video recap, prepare, akad, adat, trend & decor untuk pernikahanmu. Hasil estetik via iPhone 11 Pro.",
  keywords: [
    "wedding content creator",
    "wedding content creator magetan",
    "wcc magetan",
    "jasa video pernikahan magetan",
    "video wedding estetik",
    "content creator pernikahan jawa timur",
    "titip moment",
    "video reels wedding",
    "jasa wcc murah magetan",
    "video pernikahan iphone",
    "wedding videographer magetan",
  ],
  icons: {
    icon: "/titip-momen-logo.png",
  },
  authors: [{ name: "titip.moment" }],
  creator: "titip.moment",
  publisher: "titip.moment",
  metadataBase: new URL("https://landing-titip-momenmu.vercel.app/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "titip.moment | Wedding Content Creator Magetan",
    description:
      "Abadikan momen pernikahanmu secara estetik bersama titip.moment — Wedding Content Creator di Magetan, Jawa Timur. Paket mulai 150K.",
    url: "https://landing-titip-momenmu.vercel.app/",
    siteName: "titip.moment",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "titip.moment — Wedding Content Creator Magetan, Jawa Timur",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "titip.moment | Wedding Content Creator Magetan",
    description:
      "Jasa Wedding Content Creator profesional di Magetan. Video recap, prepare, akad & trend estetik untuk pernikahanmu. Paket mulai 150K.",
    images: ["/og-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "ID-JI",
    "geo.placename": "Magetan",
    "geo.position": "-7.6389;111.3297",
    "ICBM": "-7.6389, 111.3297",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} h-full scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
