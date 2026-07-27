"use client";

import React from "react";

export default function Services() {
  return (
    <section id="services" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      {/* Top transition gradient fade */}
      <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-[#10101a]/10 to-transparent pointer-events-none z-0" />
      <div className="w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto relative z-10">
        {/* Intro */}
        <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] gap-[35px] items-start">
          <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
            01 — Apa yang kami buat
          </span>
          <div>
            <h2 className="max-w-[760px] m-0 font-serif font-extrabold text-[clamp(35px,4.3vw,58px)] leading-[1.04] tracking-[-2.6px]">
              Setiap cinta punya bahasa. Kami bantu bicara lewat <em className="italic text-[#ff5d6c]">visual.</em>
            </h2>
          </div>
          <p className="md:col-start-2 max-w-[500px] mt-[3px] mb-0 text-[#777586] text-[13px] leading-[1.75]">
            Dari momen spontan yang tertangkap kamera, persiapan akad, hingga atmosfer hangat saat resepsi, semua terekam dengan rasa dan perhatian penuh pada setiap detail.
          </p>
        </div>

        {/* Bento Grid with subtle photo background overlays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:grid-rows-[235px_235px] gap-[14px] mt-[42px]">
          {/* Tile A */}
          <article className="p-[22px] rounded-[16px] md:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col bg-[#10101a] text-white min-h-[220px] relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
              alt="Wedding background"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10101a] via-[#10101a]/80 to-transparent pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <span className="block mb-auto font-mono text-[10px]">01 / WEDDING CONTENT</span>
              <h3 className="my-[18px] font-serif font-bold text-[30px] leading-[1.08] tracking-[-1.3px]">
                Memori yang bergerak seindah perasaan.
              </h3>
              <p className="m-0 text-[#bbb9c6] text-[10px] leading-[1.6]">
                Reels, video pendek, dan konten behind the scenes yang terasa jujur, hangat, dan sepenuhnya milikmu.
              </p>
              <a href="#pricing" className="grid place-items-center w-[43px] h-[43px] mt-auto rounded-full bg-[#ff5d6c] text-white text-[18px] hover:scale-105 transition-transform">
                ↗
              </a>
            </div>
          </article>

          {/* Tile B */}
          <article className="p-[22px] rounded-[16px] bg-[#e5ddff] text-[#10101a] relative overflow-hidden min-h-[195px] after:content-['COMING_SOON'] after:absolute after:right-[12px] after:top-[12px] after:px-[8px] after:py-[6px] after:rounded-[4px] after:bg-[#10101a] after:text-white after:font-mono after:text-[8px] after:font-bold after:tracking-[0.5px] group">
            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
              alt="Invitation background"
              className="absolute inset-0 w-full h-full object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block mb-auto font-mono text-[10px] font-bold text-[#10101a]/80">02 / DIGITAL INVITATION</span>
              <span className="block mt-[16px] text-[40px] leading-none">✉</span>
              <h3 className="my-[12px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">Undangan yang mengajak masuk ke cerita.</h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">Interaktif, personal, dan tak terasa seperti template.</p>
            </div>
          </article>

          {/* Tile C */}
          <article className="p-[22px] rounded-[16px] bg-[#ffc6a4] text-[#10101a] relative overflow-hidden min-h-[195px] after:content-['COMING_SOON'] after:absolute after:right-[12px] after:top-[12px] after:px-[8px] after:py-[6px] after:rounded-[4px] after:bg-[#10101a] after:text-white after:font-mono after:text-[8px] after:font-bold after:tracking-[0.5px] group">
            <img
              src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80"
              alt="Hang tags background"
              className="absolute inset-0 w-full h-full object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block mb-auto font-mono text-[10px] font-bold text-[#10101a]/80">03 / HANG TAGS</span>
              <h3 className="my-[18px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">Detail kecil, dampak yang besar.</h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">Souvenir tags yang sulit dilewatkan begitu saja.</p>
            </div>
          </article>

          {/* Tile D */}
          <article className="p-[22px] rounded-[16px] bg-[#dedde6] text-[#10101a] relative overflow-hidden min-h-[195px] group">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80"
              alt="Live moments background"
              className="absolute inset-0 w-full h-full object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block mb-auto font-mono text-[10px] font-bold text-[#10101a]/80">04 / LIVE MOMENTS</span>
              <h3 className="my-[18px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">Hadirmu terasa, bahkan bagi yang jauh.</h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">Bagikan suasana langsung pada orang-orang tersayang.</p>
            </div>
          </article>

          {/* Tile E */}
          <article className="p-[22px] rounded-[16px] bg-[#ff5d6c] text-white relative overflow-hidden min-h-[195px] group">
            <img
              src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=600&q=80"
              alt="Made with love background"
              className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block mb-auto font-mono text-[10px] font-bold text-white/90">WITH LOVE, ALWAYS.</span>
              <span className="block mt-[16px] text-[40px] leading-none">♥</span>
              <h3 className="my-[12px] text-[15px] font-extrabold tracking-[-0.6px]">Made with feelings.</h3>
              <p className="m-0 text-white/95 text-[10px] font-semibold leading-[1.6]">Bukan sekadar cantik di layar.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
