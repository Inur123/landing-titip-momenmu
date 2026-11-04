"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  activeSection: string;
  handleScrollTo: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, id: string) => void;
  CONTACT_LINK: string;
}

export default function Header({ activeSection, handleScrollTo, CONTACT_LINK }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Prevent hydration flicker on refresh by evaluating window.scrollY synchronously after mount
  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "Beranda" },
    { id: "services", label: "Layanan" },
    { id: "portfolio", label: "Karya" },
    { id: "pricing", label: "Paket" },
    { id: "cerita", label: "Cerita" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <>
      <header 
        className={`fixed inset-x-0 top-0 z-50 text-white ${
          scrolled ? "bg-[#10101a] shadow-xl py-0.5" : "bg-transparent py-0"
        } transition-[padding,box-shadow] duration-300`}
      >
        <nav className="w-[min(1180px,calc(100%-48px))] lg:w-[min(1080px,100%)] mx-auto h-[64px] md:h-[72px] flex items-center justify-between">
          {/* Brand Logo */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 cursor-pointer border-none bg-transparent p-0 text-left"
          >
            <Image 
              src="/titip-momen-logo.png" 
              alt="titip.moment logo" 
              width={140} 
              height={40} 
              className="object-contain h-7 md:h-8 w-auto"
              loading="eager"
            />
          </button>

          {/* Desktop Navlinks */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8 text-[12px] lg:text-[13px] font-bold">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={(e) => {
                    if (item.id === "home") {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      handleScrollTo(e, item.id);
                    }
                  }}
                  className={`transition-colors cursor-pointer border-none bg-transparent p-0 ${
                    isActive 
                      ? "text-[#ffc6a4] font-extrabold opacity-100" 
                      : "opacity-75 hover:opacity-100 text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a 
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2.5 lg:px-5 lg:py-3.5 rounded-xl bg-[#d92c3f] hover:bg-[#c02133] text-white text-[11px] lg:text-[13px] font-extrabold transition-all hover:-translate-y-0.5 shadow-md"
            >
              Konsultasi Layanan
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden border-none bg-transparent text-white text-2xl cursor-pointer p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7 text-white" /> : <Menu className="w-7 h-7 text-white" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Backdrop & Drawer Panel */}
      <div 
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs md:hidden transition-opacity duration-300 pointer-events-auto ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div 
        className={`fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-[340px] bg-[#10101a] text-white flex flex-col p-6 md:hidden shadow-2xl transition-transform duration-300 ease-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <Image 
            src="/titip-momen-logo.png" 
            alt="titip.moment logo" 
            width={130} 
            height={36} 
            className="object-contain h-8 w-auto"
          />
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="text-white p-2 border-none bg-transparent cursor-pointer hover:text-[#ff5d6c] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex flex-col gap-6 mt-8">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (item.id === "home") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    handleScrollTo(e, item.id);
                  }
                }}
                className={`text-left text-lg font-bold border-none bg-transparent cursor-pointer flex items-center justify-between transition-colors ${
                  isActive ? "text-[#ffc6a4]" : "text-white hover:text-[#ff5d6c]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-[#ffc6a4]">✦</span>}
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-6 border-t border-white/10">
          <a 
            href={CONTACT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center py-3.5 rounded-xl bg-[#d92c3f] hover:bg-[#c02133] text-white font-extrabold text-sm transition-colors shadow-md"
          >
            Konsultasi Layanan
          </a>
        </div>
      </div>
    </>
  );
}
