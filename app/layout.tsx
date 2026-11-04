import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const title = "WCC & Undangan Digital Magetan | titip.moment";
const description =
  "Wedding Content Creator (WCC) dan Undangan Digital di Magetan. Paket WCC mulai 150K dan konsultasi undangan online langsung via WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://titipmoment.id"),
  title,
  description,
  applicationName: "titip.moment",
  keywords: [
    "WCC Magetan",
    "Wedding Content Creator Magetan",
    "Undangan Digital Magetan",
    "Undangan Online Magetan",
    "Content Creator Pernikahan Magetan",
    "Video Pernikahan Magetan",
    "titip moment",
  ],
  authors: [{ name: "titip.moment", url: "https://titipmoment.id" }],
  creator: "titip.moment",
  publisher: "titip.moment",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/titip-momen-logo.png",
    apple: "/titip-momen-logo.png",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "titip.moment",
    images: [
      {
        url: "/og-banner-v2.jpg",
        width: 1200,
        height: 630,
        alt: "titip.moment, Wedding Content Creator dan Undangan Digital Magetan",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-banner-v2.jpg"],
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
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
