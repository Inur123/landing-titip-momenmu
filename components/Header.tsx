"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  activeSection: string;
  handleScrollTo: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, id: string) => void;
  CONTACT_LINK: string;
}

export default function Header({ activeSection, handleScrollTo, CONTACT_LINK }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Beranda" },
    { id: "services", label: "Layanan" },
    { id: "portfolio", label: "Portfolio" },
    { id: "pricing", label: "Pilihan Paket" },
    { id: "testimonials", label: "Testimoni" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group cursor-pointer border-none bg-transparent"
          >
            <Image 
              src="/titip-momen-logo.png" 
              alt="titip.moment logo" 
              width={160} 
              height={50} 
              className="object-contain h-12 w-auto"
              priority
            />
          </button>

          {/* Desktop Navigation with sliding active underline indicator */}
          <nav className="hidden md:flex items-center gap-8">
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
                  className={`font-semibold transition-colors cursor-pointer border-none bg-transparent relative py-1.5 text-sm ${
                    isActive ? "text-[#D92525]" : "text-zinc-700 hover:text-[#D92525]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktopActiveIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D92525] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <a 
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D92525] hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-sm hover:shadow cursor-pointer border-none block text-center"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-zinc-800 hover:text-[#D92525] transition-colors focus:outline-none cursor-pointer border-none bg-transparent"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer - Premium Right Side Full Height Slide-in */}
      {/* Backdrop Overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      {/* Drawer Container */}
      <div className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-[#FAF8F5] shadow-2xl flex flex-col p-6 z-50 transition-transform duration-300 ease-in-out md:hidden border-l border-zinc-200 ${
        mobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex items-center justify-between mb-8">
          <Image 
            src="/titip-momen-logo.png" 
            alt="titip.moment logo" 
            width={130} 
            height={40} 
            className="object-contain h-10 w-auto"
          />
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-zinc-800 hover:text-[#D92525] focus:outline-none cursor-pointer border-none bg-transparent"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex flex-col gap-6 flex-grow">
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
                className={`text-lg font-bold py-1 cursor-pointer text-left w-full border-none bg-transparent relative flex items-center justify-between ${
                  isActive ? "text-[#D92525]" : "text-zinc-800 hover:text-[#D92525]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#D92525]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Drawer Footer CTA */}
        <div className="mt-auto pt-6 border-t border-zinc-200">
          <a 
            href={CONTACT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#D92525] text-white py-3 rounded-full text-center font-bold hover:bg-red-700 transition-colors cursor-pointer border-none block"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </>
  );
}
