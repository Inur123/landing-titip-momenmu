"use client";

import React from "react";

export default function Testimonials() {
  return (
    <section id="cerita" className="py-[70px] md:py-[104px] bg-[#eceaf2] relative overflow-hidden">
      {/* Aesthetic distinct background photo overlay with smooth fade edges */}
      <img
        src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1800&q=85"
        alt="Testimonials section background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#eceaf2] to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] gap-[35px] items-start">
          <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
            04 — Dari mereka yang sudah merasa
          </span>
          <div>
            <h2 className="max-w-[760px] m-0 font-serif font-extrabold text-[clamp(35px,4.3vw,58px)] leading-[1.04] tracking-[-2.6px]">
              Akhirnya, ini selalu tentang <em className="italic text-[#ff5d6c]">perasaan.</em>
            </h2>
          </div>
          <p className="md:col-start-2 max-w-[410px] mt-[3px] mb-0 text-[#3d3b4a] text-[13px] font-medium leading-[1.75]">
            Cerita kecil dari pasangan yang mempercayakan momen berharga mereka kepada titip.moment.
          </p>
        </div>

        <div className="grid grid-cols-1 max-[1050px]:grid-cols-2 lg:grid-cols-3 gap-[15px] mt-[39px]">
          {/* Quote 1 - WCC */}
          <article className="min-h-[211px] p-[22px] rounded-[16px] bg-white/95 backdrop-blur-sm border border-[#dedce4] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <mark className="bg-transparent text-[#ff5d6c] font-serif font-extrabold text-[32px] leading-none p-0 inline-block">“</mark>
            <p className="min-h-[85px] mt-[10px] mb-0 text-[#3d3b4a] text-[11px] font-medium leading-[1.7]">
              Hasil videonya bikin kami bisa merasakan lagi suasana akad yang hangat itu. Semua momen candid kecil yang kami lewatkan justru terekam sempurna.
            </p>
            <div className="mt-4 pt-3 border-t border-[#f0eee6]">
              <b className="text-[11px] font-extrabold block text-[#1d1c29]">Riana &amp; Farhan</b>
              <small className="block mt-[2px] text-[#ff5d6c] text-[8px] font-mono font-bold uppercase tracking-[0.5px]">WEDDING CONTENT CREATOR</small>
            </div>
          </article>

          {/* Quote 2 - WCC */}
          <article className="min-h-[211px] p-[22px] rounded-[16px] bg-white/95 backdrop-blur-sm border border-[#dedce4] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <mark className="bg-transparent text-[#ff5d6c] font-serif font-extrabold text-[32px] leading-none p-0 inline-block">“</mark>
            <p className="min-h-[85px] mt-[10px] mb-0 text-[#3d3b4a] text-[11px] font-medium leading-[1.7]">
              Cepat banget prosesnya! H+1 acara video Reels udah siap diposting dengan tone warna estetik dan lagu yang pas banget sama mood kami.
            </p>
            <div className="mt-4 pt-3 border-t border-[#f0eee6]">
              <b className="text-[11px] font-extrabold block text-[#1d1c29]">Diva &amp; Aris</b>
              <small className="block mt-[2px] text-[#ff5d6c] text-[8px] font-mono font-bold uppercase tracking-[0.5px]">WEDDING CONTENT CREATOR</small>
            </div>
          </article>

          {/* Quote 3 - WCC */}
          <article className="min-h-[211px] p-[22px] rounded-[16px] bg-white/95 backdrop-blur-sm border border-[#dedce4] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between max-[1050px]:col-span-2 lg:col-span-1">
            <mark className="bg-transparent text-[#ff5d6c] font-serif font-extrabold text-[32px] leading-none p-0 inline-block">“</mark>
            <p className="min-h-[85px] mt-[10px] mb-0 text-[#3d3b4a] text-[11px] font-medium leading-[1.7]">
              Timnya ramah dan santai banget waktu mendampingi, bikin kami sama sekali nggak canggung di depan kamera selama prosesi resepsi.
            </p>
            <div className="mt-4 pt-3 border-t border-[#f0eee6]">
              <b className="text-[11px] font-extrabold block text-[#1d1c29]">Putri &amp; Danang</b>
              <small className="block mt-[2px] text-[#ff5d6c] text-[8px] font-mono font-bold uppercase tracking-[0.5px]">WEDDING CONTENT CREATOR</small>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
