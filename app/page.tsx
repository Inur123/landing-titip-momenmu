"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import Footer from "../components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const CONTACT_LINK = "https://wa.me/6285706637146?text=" + encodeURIComponent("Halo titip.moment, saya ingin pesan layanan Wedding Content Creator.");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const sections = [
        { id: "home", element: document.getElementById("home") },
        { id: "services", element: document.getElementById("services") },
        { id: "portfolio", element: document.getElementById("portfolio") },
        { id: "pricing", element: document.getElementById("pricing") },
        { id: "cerita", element: document.getElementById("cerita") },
        { id: "faq", element: document.getElementById("faq") },
      ];

      let currentSection = "home";
      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= 140) {
            currentSection = section.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 60;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "titip.moment",
    image: "https://landing-titip-momenmu.vercel.app/og-banner.jpg",
    telephone: "+6285706637146",
    url: "https://landing-titip-momenmu.vercel.app/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Magetan",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    description:
      "Jasa Wedding Content Creator (WCC) profesional di Magetan, Jawa Timur. Video recap, prepare, akad, adat, trend & decor untuk pernikahanmu. Paket mulai 150K.",
    priceRange: "Rp150.000 - Rp350.000",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: -7.6389,
        longitude: 111.3297,
      },
      geoRadius: "50000",
    },
    sameAs: [
      "https://www.instagram.com/titip.moment_mu/",
      "https://linktr.ee/DYFlie",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana cara memesan layanan WCC titip.moment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hubungi kami melalui WhatsApp, ceritakan tanggal dan konsep acara pernikahanmu, lalu kami akan mengonfirmasi ketersediaan jadwal tim WCC.",
        },
      },
      {
        "@type": "Question",
        name: "Berapa lama proses hasil video WCC selesai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Seluruh hasil video vertikal dan Reels yang sudah di-edit estetik akan selesai dalam 1–2 hari kerja, plus semua berkas foto/video asli (raw footage) dikirimkan via Google Drive.",
        },
      },
      {
        "@type": "Question",
        name: "Apa saja paket Wedding Content Creator yang tersedia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tersedia 3 paket: Paket 1 (150K) — 1 video recap, 2 konten, 3 jam standby; Paket 2 (250K) — 1 video prepare, 1 recap, 1 adat, 2 trend, 1 decor, 4 jam standby; Paket 3 (350K) — 2 video prepare, 1 recap, 1 beauty, 1 akad, 1 adat, 1 decor, 2 trend, 7 jam standby. Semua paket termasuk Google Drive.",
        },
      },
      {
        "@type": "Question",
        name: "Apakah layanan WCC tersedia di luar area Magetan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tentu tersedia! Untuk acara di luar area Magetan (seperti Madiun, Ngawi, Ponorogo, dll), akan dikenakan tambahan biaya ongkir yang didiskusikan terlebih dahulu.",
        },
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f6f2] text-[#1d1c29]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header
        activeSection={activeSection}
        handleScrollTo={handleScrollTo}
        CONTACT_LINK={CONTACT_LINK}
      />

      <main className="flex-grow">
        <Hero handleScrollTo={handleScrollTo} />

        <Services />

        <Portfolio />

        <Pricing CONTACT_LINK={CONTACT_LINK} />

        <Testimonials />

        <Faq />
      </main>

      <Footer handleScrollTo={handleScrollTo} />

      {/* Floating Scroll to Top button matching design specs */}
      <button
        onClick={scrollToTop}
        className={`fixed right-[20px] bottom-[20px] z-50 w-[37px] h-[37px] rounded-full bg-[#ff5d6c] text-white text-[18px] flex items-center justify-center border-none shadow-md cursor-pointer transition-all duration-200 ${
          showScrollTop
            ? "opacity-100 pointer-events-auto hover:bg-[#ea4e5e] hover:-translate-y-0.5"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Ke atas"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
