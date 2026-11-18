"use client";

import React from "react";
import Image from "next/image";

interface FooterProps {
  handleScrollTo: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    id: string,
  ) => void;
}

export default function Footer({ handleScrollTo }: FooterProps) {
  return (
    <footer id="kontak" className="pt-[52px] pb-[18px] text-[#b8b6c2] bg-[#10101a] relative overflow-hidden">
      {/* Clearly visible background photo overlay */}
      <Image
        src="/images/wedding-preparation.jpg"
        alt="Footer background overlay"
        fill
        sizes="100vw"
        className="object-cover opacity-55 pointer-events-none brightness-90 contrast-110"
      />
      <div className="absolute inset-0 bg-[#10101a]/70 backdrop-brightness-75 pointer-events-none" />

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-[35px] lg:gap-[48px] pb-[45px]">
        {/* Brand Col */}
        <div className="sm:col-span-2 md:col-span-1 lg:col-span-1 max-sm:flex max-sm:flex-col max-sm:items-center max-sm:text-center">
          <button
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="p-0 border-none bg-transparent cursor-pointer text-left inline-block mb-3"
          >
            <Image 
              src="/titip-momen-logo.png" 
              alt="titip.moment logo" 
              width={160} 
              height={45} 
              className="object-contain h-9 w-auto mx-auto"
            />
          </button>
          <p className="max-w-[270px] text-[11px] leading-[1.7] mt-2 text-[#b8b6c2]">
            Wedding Content Creator, Photobooth Digital QR, dan Undangan Digital untuk pernikahan di Magetan dan sekitarnya.
          </p>
        </div>

        {/* Explore */}
        <div className="max-sm:text-center">
          <h3 className="mt-[3px] mb-[15px] text-[#ffc6a4] font-mono text-[10px] font-medium uppercase">
            Explore
          </h3>
          <ul className="p-0 m-0 list-none">
            <li className="my-[9px] text-[11px]">
              <a href="#services" onClick={(e) => handleScrollTo(e, "services")} className="hover:text-[#ff5d6c] transition-colors">
                Layanan
              </a>
            </li>
            <li className="my-[9px] text-[11px]">
              <a href="https://photobooth.titipmoment.id/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff5d6c] transition-colors">
                Photobooth Digital ↗
              </a>
            </li>
            <li className="my-[9px] text-[11px]">
              <a href="#portfolio" onClick={(e) => handleScrollTo(e, "portfolio")} className="hover:text-[#ff5d6c] transition-colors">
                Karya pilihan
              </a>
            </li>
            <li className="my-[9px] text-[11px]">
              <a href="#pricing" onClick={(e) => handleScrollTo(e, "pricing")} className="hover:text-[#ff5d6c] transition-colors">
                Pilihan paket
              </a>
            </li>
          </ul>
        </div>

        {/* Say hello */}
        <div className="max-sm:text-center">
          <h3 className="mt-[3px] mb-[15px] text-[#ffc6a4] font-mono text-[10px] font-medium uppercase">
            Say hello
          </h3>
          <ul className="p-0 m-0 list-none">
            <li className="my-[9px] text-[11px]">Magetan, Jawa Timur</li>
            <li className="my-[9px] text-[11px]">
              <a href="mailto:kontak@titipmoment.id" className="hover:text-[#ff5d6c] transition-colors">
                kontak@titipmoment.id
              </a>
            </li>
            <li className="my-[9px] text-[11px]">
              <a 
                href="https://wa.me/6285706637146" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#ff5d6c] transition-colors"
              >
                +62 857-0663-7146
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div className="max-sm:text-center">
          <h3 className="mt-[3px] mb-[15px] text-[#ffc6a4] font-mono text-[10px] font-medium uppercase">
            Social
          </h3>
          <ul className="p-0 m-0 list-none">
            <li className="my-[9px] text-[11px]">
              <a href="https://www.instagram.com/titip.moment_mu/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff5d6c] transition-colors">
                Instagram
              </a>
            </li>
            <li className="my-[9px] text-[11px]">
              <a href="https://linktr.ee/DYFlie" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff5d6c] transition-colors">
                TikTok / Linktree
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto flex justify-between max-sm:flex-col max-sm:items-center max-sm:text-center max-sm:gap-[7px] pt-[17px] border-t border-white/10 text-[#a8a6b4] font-mono text-[10px]">
        <span>© 2026 TITIP.MOMENT — ALL RIGHTS RESERVED</span>
        <span>MADE WITH ♥ IN MAGETAN</span>
      </div>
    </footer>
  );
}
