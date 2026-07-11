import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "titip.moment | Wedding Content Creator & Undangan Digital Magetan",
  description:
    "Spesialis Wedding Content Creator (WCC), Undangan Web Digital Premium, & Hang Tags Modern di Magetan & Jawa Timur. Abadikan momen pernikahanmu secara Aesthetic.",
  keywords: [
    "wedding content creator",
    "wedding content creator magetan",
    "wcc magetan",
    "undangan digital magetan",
    "undangan digital premium",
    "undangan digital web",
    "hang tags souvenir",
    "titip moment",
    "content creator pernikahan",
    "souvenir tags magetan",
  ],
  icons: {
    icon: "/titip-momen-logo.png",
  },
  authors: [{ name: "titip.moment" }],
  creator: "titip.moment",
  publisher: "titip.moment",
  metadataBase: new URL("https://landing-titip-momenmu.vercel.app/"), // Ganti dengan domain produksi resmi nanti jika sudah dideploy
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "titip.moment | Wedding Content Creator & Undangan Digital Magetan",
    description:
      "Abadikan momen pernikahanmu secara Aesthetic. Layanan WCC, Undangan Web Digital Premium, & Hang Tags Modern di Magetan & Jawa Timur.",
    url: "https://landing-titip-momenmu.vercel.app/",
    siteName: "titip.moment",
    images: [
      {
        url: "/titip-momen-logo.png",
        width: 1200,
        height: 630,
        alt: "titip.moment Wedding Content Creator & Undangan Digital",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "titip.moment | Wedding Content Creator & Undangan Digital Magetan",
    description:
      "Abadikan momen pernikahanmu secara Aesthetic. Layanan WCC, Undangan Web Digital Premium, & Hang Tags Modern.",
    images: ["/titip-momen-logo.png"],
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
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
