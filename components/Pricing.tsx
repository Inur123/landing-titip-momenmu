"use client";

import React from "react";

interface PricingProps {
  CONTACT_LINK: string;
}

export default function Pricing({ CONTACT_LINK }: PricingProps) {
  return (
    <section id="pricing" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      {/* Aesthetic distinct background photo overlay */}
      <img
        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=85"
        alt="Pricing section background"
        className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto">
        <div className="flex justify-between items-end gap-[20px] mb-[35px] max-sm:flex-col max-sm:items-start">
          <div>
            <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
              03 — Pilih cara bercerita
            </span>
            <h2 className="mt-[10px] mb-0 font-serif font-extrabold text-[clamp(34px,4vw,53px)] leading-none tracking-[-2px] text-[#1d1c29]">
              Find your<br />perfect match.
            </h2>
          </div>
          <p className="max-w-[310px] text-[#3d3b4a] text-[11px] font-medium leading-[1.7] m-0">
            Paket yang fleksibel untuk cerita sederhana hingga hari pernikahan yang penuh kejutan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px]">
          {/* Plan 1 - Featured / Active */}
          <article className="min-h-[365px] p-[22px] border border-[#1d1c29] rounded-[15px] bg-[#1d1c29] text-white flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
                STARTER STORY
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Wedding Content Creator</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                350K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#c3c1ce] text-[10px] leading-[1.55]">
                Untuk kamu yang ingin menyimpan momen tulus tanpa ribet.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">4–5 jam coverage</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">12 video vertikal estetik</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Raw moments via Drive</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Editing 1–2 hari</li>
              </ul>
            </div>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#ff5d6c] hover:bg-[#ea4e5e] text-white text-[9px] font-extrabold text-center transition-all inline-block"
            >
              Pilih paket ini →
            </a>
          </article>

          {/* Plan 2 - Coming Soon */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between relative overflow-hidden after:content-['COMING_SOON'] after:absolute after:top-[18px] after:-right-[30px] after:px-[34px] after:py-[7px] after:bg-[#ff5d6c] after:text-white after:font-mono after:text-[8px] after:font-bold after:tracking-[0.7px] after:rotate-45">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
                MOST LOVED
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Undangan Digital Premium</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                99K <small className="text-[9px] font-normal tracking-normal">/ link</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#777586] text-[10px] leading-[1.55]">
                Undangan interaktif untuk membuat tamu ikut merasakan ceritamu.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Nama tamu unlimited</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">RSVP &amp; Google Maps</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Galeri foto dan musik</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Aktif selama 1 tahun</li>
              </ul>
            </div>
            <span className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#a8a6af] text-white text-[9px] font-extrabold text-center inline-block pointer-events-none">
              Segera Hadir
            </span>
          </article>

          {/* Plan 3 - Coming Soon */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between relative overflow-hidden after:content-['COMING_SOON'] after:absolute after:top-[18px] after:-right-[30px] after:px-[34px] after:py-[7px] after:bg-[#ff5d6c] after:text-white after:font-mono after:text-[8px] after:font-bold after:tracking-[0.7px] after:rotate-45">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
                KEEPSAKE DETAIL
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Hang Tags &amp; Card</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                75K <small className="text-[9px] font-normal tracking-normal">/ 100 pcs</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#777586] text-[10px] leading-[1.55]">
                Sentuhan fisik yang menjadi bagian kecil dari memori besar.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Desain sesuai tema</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Art paper / linen premium</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Cutting &amp; tali pilihan</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Proses 3–5 hari</li>
              </ul>
            </div>
            <span className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#a8a6af] text-white text-[9px] font-extrabold text-center inline-block pointer-events-none">
              Segera Hadir
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
