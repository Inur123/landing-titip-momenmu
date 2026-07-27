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
    image: "https://landing-titip-momenmu.vercel.app/titip-momen-logo.png",
    telephone: "+6285706637146",
    url: "https://landing-titip-momenmu.vercel.app/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Magetan",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    description:
      "Spesialis Wedding Content Creator (WCC), Undangan Web Digital Premium, & Hang Tags Modern di Magetan, Jawa Timur.",
    priceRange: "RP",
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f6f2] text-[#1d1c29]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
