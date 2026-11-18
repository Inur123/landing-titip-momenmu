"use client";

import React from "react";
import Image from "next/image";

interface HeroProps {
  handleScrollTo: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    id: string,
  ) => void;
}

export default function Hero({ handleScrollTo }: HeroProps) {
  return (
    <>
      <section
        id="home"
        className="relative min-h-[700px] pt-[130px] pb-[55px] overflow-hidden text-white bg-[#10101a] [background:radial-gradient(circle_at_12%_94%,#3b213b55_0_2px,transparent_3px),radial-gradient(circle_at_16%_90%,#ffb3a955_0_3px,transparent_4px),radial-gradient(circle_at_88%_12%,#e5ddff22_0_2px,transparent_3px),#10101a] before:content-[''] before:absolute before:w-[630px] before:h-[630px] before:-right-[180px] before:-top-[180px] before:border before:border-white/15 before:rounded-full before:box-content before:[box-shadow:0_0_0_70px_#ffffff05,0_0_0_140px_#ffffff03] after:content-['✿'] after:absolute after:left-[4%] after:bottom-[9%] after:z-0 after:color-[#ffb3a9] after:opacity-20 after:font-serif after:text-[150px] after:leading-none after:-rotate-12 after:pointer-events-none"
      >
        {/* Aesthetic distinct background photo overlay for Hero */}
        <Image
          src="/images/wedding-ceremony.jpg"
          alt="Hero background overlay"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover opacity-45 pointer-events-none brightness-90 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10101a]/90 via-[#10101a]/75 to-[#10101a]/50 pointer-events-none" />
        <div className="w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-[1fr_0.95fr] gap-[24px] md:gap-[50px] items-center">
          {/* Copy section */}
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-[7px] px-[11px] py-[8px] border border-current rounded-full font-mono text-[10px] font-medium tracking-[0.6px] uppercase text-white">
              <i className="w-[7px] h-[7px] rounded-full bg-current inline-block" /> WCC, Photobooth &amp; Undangan Digital Magetan
            </span>
            <h1 className="max-w-[650px] my-[22px] font-serif font-extrabold text-[clamp(48px,6vw,84px)] leading-[0.91] tracking-[-3px] max-md:tracking-[-2.8px]">
              Ceritamu hadir dalam <em className="italic font-normal text-[#ffc6a4]">momen dan undangan.</em>
            </h1>
            <p className="max-w-[450px] text-[#c3c1ce] text-[13px] leading-[1.75]">
              titip.moment menyediakan Wedding Content Creator, Photobooth Digital QR, dan Undangan Digital untuk pernikahan di Magetan dan sekitarnya.
            </p>
            <div className="flex gap-[10px] flex-wrap mt-[28px]">
              <a
                href="#pricing"
                onClick={(e) => handleScrollTo(e, "pricing")}
                className="inline-flex items-center justify-center gap-[12px] px-[19px] py-[14px] rounded-[10px] bg-[#d92c3f] hover:bg-[#c02133] text-white text-[11px] font-extrabold transition-all hover:-translate-y-[2px]"
              >
                Lihat pilihan layanan <b className="font-extrabold">→</b>
              </a>
              <a
                href="#portfolio"
                onClick={(e) => handleScrollTo(e, "portfolio")}
                className="inline-flex items-center justify-center gap-[12px] px-[19px] py-[14px] rounded-[10px] bg-white/10 hover:bg-white hover:text-[#10101a] text-white text-[11px] font-extrabold transition-all shadow-[inset_0_0_0_1px_#ffffff42]"
              >
                Lihat karya terpilih
              </a>
            </div>
            <div className="flex items-center gap-[14px] mt-[54px] text-[#c3c1ce] text-[10px]">
              <div className="flex">
                <b className="grid place-items-center w-[29px] h-[29px] -ml-[6px] first:ml-0 border-2 border-[#10101a] rounded-full bg-[#ffc6a4] text-[#10101a] text-[8px] font-black">AS</b>
                <b className="grid place-items-center w-[29px] h-[29px] -ml-[6px] border-2 border-[#10101a] rounded-full bg-[#e5ddff] text-[#10101a] text-[8px] font-black">RN</b>
                <b className="grid place-items-center w-[29px] h-[29px] -ml-[6px] border-2 border-[#10101a] rounded-full bg-[#dedde6] text-[#10101a] text-[8px] font-black">LD</b>
              </div>
              <span className="leading-tight">
                Sudah menjadi bagian dari<br />100+ cerita bahagia
              </span>
            </div>
          </div>

          {/* Visual Frames Section */}
          <div className="h-[464px] max-md:h-[390px] relative max-md:mt-2 before:content-['✦__❀'] before:absolute before:top-[19%] before:-left-[5%] before:z-0 before:text-[#e5ddff] before:opacity-35 before:font-serif before:text-[42px] before:leading-none before:tracking-[16px] before:-rotate-12 before:pointer-events-none">
            <div className="absolute right-[2px] max-md:right-[-3px] top-[40px] z-20 px-[13px] py-[11px] rounded-[8px] bg-[#e5ddff] text-[#1d1c29] text-[9px] font-extrabold rotate-[7deg] shadow-lg">
              THEIR DAY, THEIR RULES.
              <small className="block mt-[3px] font-mono text-[9px] font-normal">MAGETAN · EAST JAVA</small>
            </div>
            <div className="w-[300px] max-md:w-[260px] h-[405px] max-md:h-[360px] absolute top-0 right-[46px] max-md:right-[17px] z-10 overflow-hidden rounded-[150px_150px_16px_16px] border border-white/30">
              <Image
                src="/images/wedding-couple.jpg"
                alt="Pasangan pengantin"
                fill
                sizes="(max-width: 768px) 260px, 300px"
                className="object-cover brightness-90 saturate-90"
              />
            </div>
            <div className="w-[150px] h-[190px] absolute bottom-0 left-[10px] max-md:left-0 z-10 overflow-hidden border-[8px] border-[#10101a] rounded-[75px_75px_10px_10px] shadow-[0_0_0_1px_#ffffff36]">
              <Image
                src="/images/wedding-detail.jpg"
                alt="Detail pernikahan"
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>
            <b className="absolute bottom-[15px] right-0 z-10 text-[#ffc6a4] font-serif text-[54px] font-bold leading-none">✦</b>
          </div>
        </div>
        <span className="hidden md:block absolute bottom-[17px] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[1px] text-[#c3c1ce] font-medium">
          SCROLL TO DISCOVER ↓
        </span>
      </section>

      {/* Marquee Ticker */}
      <div className="overflow-hidden py-[15px] bg-[#d92c3f] text-white font-mono text-[11px] font-semibold tracking-[0.4px]" aria-label="titip.moment wedding studio">
        <div className="animate-marquee-track">
          <span className="flex-none whitespace-nowrap pr-[24px]">
            ✦ &nbsp; WEDDING CONTENT CREATOR MAGETAN &nbsp; ✦ &nbsp; PHOTOBOOTH DIGITAL QR &nbsp; ✦ &nbsp; UNDANGAN DIGITAL MAGETAN &nbsp; ✦ &nbsp; TITIP.MOMENT &nbsp;
          </span>
          <span aria-hidden="true" className="flex-none whitespace-nowrap pr-[24px]">
            ✦ &nbsp; WEDDING CONTENT CREATOR MAGETAN &nbsp; ✦ &nbsp; PHOTOBOOTH DIGITAL QR &nbsp; ✦ &nbsp; UNDANGAN DIGITAL MAGETAN &nbsp; ✦ &nbsp; TITIP.MOMENT &nbsp;
          </span>
          <span aria-hidden="true" className="flex-none whitespace-nowrap pr-[24px]">
            ✦ &nbsp; WEDDING CONTENT CREATOR MAGETAN &nbsp; ✦ &nbsp; PHOTOBOOTH DIGITAL QR &nbsp; ✦ &nbsp; UNDANGAN DIGITAL MAGETAN &nbsp; ✦ &nbsp; TITIP.MOMENT &nbsp;
          </span>
          <span aria-hidden="true" className="flex-none whitespace-nowrap pr-[24px]">
            ✦ &nbsp; WEDDING CONTENT CREATOR MAGETAN &nbsp; ✦ &nbsp; PHOTOBOOTH DIGITAL QR &nbsp; ✦ &nbsp; UNDANGAN DIGITAL MAGETAN &nbsp; ✦ &nbsp; TITIP.MOMENT &nbsp;
          </span>
        </div>
      </div>
    </>
  );
}
