import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "titip.moment | Wedding Content Creator & Undangan Digital",
  description: "Spesialis Wedding Content Creator (WCC), Undangan Digital Premium, & Hang Tags Modern di Magetan, Jawa Timur. Jadikan momen pernikahanmu abadi dan estetik.",
  keywords: ["wedding content creator", "wcc magetan", "undangan digital magetan", "undangan digital", "hang tags", "titip moment"],
  icons: {
    icon: "/titip-momen-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}

