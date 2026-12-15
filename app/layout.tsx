import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const title = "WCC, Photobooth & Undangan Digital Magetan | titip.moment";
const description =
  "Wedding Content Creator (WCC), Photobooth Digital QR, dan Undangan Digital di Magetan. Paket WCC mulai 200K, Photobooth Digital real-time, serta konsultasi undangan online langsung via WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://titipmoment.id"),
  title,
  description,
  applicationName: "titip.moment",
  manifest: "/site.webmanifest",
  keywords: [
    "WCC Magetan",
    "Wedding Content Creator Magetan",
    "Photobooth Digital Magetan",
    "Photobooth Pernikahan QR",
    "Photobox Digital HP",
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
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "titip.moment",
    images: [
      {
        url: "/logo-og-v2.png",
        width: 1731,
        height: 909,
        alt: "titip.moment, Wedding Content Creator, Photobooth & Undangan Digital Magetan",
      },
      {
        url: "/og-logo-square.png",
        width: 600,
        height: 600,
        alt: "Logo titip.moment",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo-og-v2.png"],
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
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} h-full scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background"
      >
        {children}
      </body>
    </html>
  );
}
