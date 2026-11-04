"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

import Header from "./Header";
import Hero from "./Hero";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Pricing from "./Pricing";
import Testimonials from "./Testimonials";
import Faq from "./Faq";
import Footer from "./Footer";

export default function HomeClient() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const GENERAL_CONTACT_LINK =
    "https://wa.me/6285706637146?text=" +
    encodeURIComponent(
      "Halo titip.moment, saya ingin konsultasi layanan WCC atau Undangan Digital.",
    );
  const WCC_CONTACT_LINK =
    "https://wa.me/6285706637146?text=" +
    encodeURIComponent(
      "Halo titip.moment, saya ingin pesan layanan Wedding Content Creator.",
    );
  const INVITATION_CONTACT_LINK =
    "https://wa.me/6285706637146?text=" +
    encodeURIComponent(
      "Halo titip.moment, saya ingin konsultasi Undangan Digital Premium.",
    );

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

  return (
    <>
      <Header
        activeSection={activeSection}
        handleScrollTo={handleScrollTo}
        CONTACT_LINK={GENERAL_CONTACT_LINK}
      />

      <main className="flex-grow">
        <Hero handleScrollTo={handleScrollTo} />

        <Services />

        <Portfolio />

        <Pricing
          WCC_CONTACT_LINK={WCC_CONTACT_LINK}
          INVITATION_CONTACT_LINK={INVITATION_CONTACT_LINK}
        />

        <Testimonials />

        <Faq />
      </main>

      <Footer handleScrollTo={handleScrollTo} />

      {/* Floating Scroll to Top button matching design specs */}
      <button
        onClick={scrollToTop}
        className={`fixed right-[20px] bottom-[20px] z-50 w-[37px] h-[37px] rounded-full bg-[#d92c3f] text-white text-[18px] flex items-center justify-center border-none shadow-md cursor-pointer transition-all duration-200 ${
          showScrollTop
            ? "opacity-100 pointer-events-auto hover:bg-[#c02133] hover:-translate-y-0.5"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Ke atas"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
