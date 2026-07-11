"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

// Import Refactored Components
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
  const CONTACT_LINK = "https://wa.me/6285706637146?text=Halo%20titip.moment%2C%20saya%20tertarik%20dengan%20layanan%20Wedding%20Content%20Creator%20%2F%20Undangan%20Digital.%20Boleh%20tahu%20info%20selengkapnya%3F";

  // Scrollspy & Back to Top button scroll triggers
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button visibility
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Detect current active section based on scroll offsets
      const sections = [
        { id: "home", element: document.getElementById("home") },
        { id: "services", element: document.getElementById("services") },
        { id: "portfolio", element: document.getElementById("portfolio") },
        { id: "pricing", element: document.getElementById("pricing") },
        { id: "testimonials", element: document.getElementById("testimonials") },
        { id: "faq", element: document.getElementById("faq") }
      ];

      let currentSection = "home";
      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          // If the element's top boundary has crossed the header/trigger line (120px from top)
          if (rect.top <= 120) {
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
      behavior: "smooth"
    });
  };

  // Custom smooth scroll handler to keep URLs clean without showing hashes
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "titip.moment",
    "image": "https://landing-titip-momenmu.vercel.app/titip-momen-logo.png",
    "telephone": "+6285706637146",
    "url": "https://landing-titip-momenmu.vercel.app/",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Magetan",
      "addressRegion": "Jawa Timur",
      "addressCountry": "ID"
    },
    "description": "Spesialis Wedding Content Creator (WCC), Undangan Web Digital Premium, & Hang Tags Modern di Magetan, Jawa Timur.",
    "priceRange": "RP"
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-zinc-900">
      {/* JSON-LD Local Business Structured Data for Google SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Refactored Header */}
      <Header 
        activeSection={activeSection} 
        handleScrollTo={handleScrollTo} 
        CONTACT_LINK={CONTACT_LINK} 
      />

      {/* Refactored Hero Section */}
      <Hero 
        CONTACT_LINK={CONTACT_LINK} 
        handleScrollTo={handleScrollTo}
      />

      {/* Refactored Services Section */}
      <Services 
        CONTACT_LINK={CONTACT_LINK}
      />

      {/* Refactored Portfolio Section */}
      <Portfolio />

      {/* Refactored Pricing Section */}
      <Pricing 
        CONTACT_LINK={CONTACT_LINK}
      />

      {/* Refactored Testimonials Section */}
      <Testimonials />

      {/* Refactored FAQ Section */}
      <Faq />

      {/* Refactored Footer */}
      <Footer 
        handleScrollTo={handleScrollTo} 
      />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 bg-[#D92525] hover:bg-red-700 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-none flex items-center justify-center ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Kembali ke atas"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
