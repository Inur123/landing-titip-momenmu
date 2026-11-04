"use client";

import React from "react";
import Image from "next/image";

interface PricingProps {
  WCC_CONTACT_LINK: string;
  INVITATION_CONTACT_LINK: string;
}

const buttonClass =
  "w-full min-h-[44px] mt-[6px] px-[11px] py-[11px] rounded-[10px] bg-[#d92c3f] hover:bg-[#c02133] text-white text-[9px] font-extrabold text-center transition-colors inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d92c3f]";

export default function Pricing({
  WCC_CONTACT_LINK,
  INVITATION_CONTACT_LINK,
}: PricingProps) {
  return (
    <section
      id="pricing"
      className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden"
    >
      <Image
        src="/images/garden-wedding.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-15 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto">
        <div className="flex justify-between items-end gap-[20px] mb-[35px] max-sm:flex-col max-sm:items-start">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
              03 / Pilih layananmu
            </span>
            <h2 className="mt-[10px] mb-0 font-serif font-extrabold text-[clamp(34px,4vw,53px)] leading-none tracking-[-2px] text-[#1d1c29]">
              WCC atau<br />undangan digital.
            </h2>
          </div>
          <p className="max-w-[360px] text-[#4e4c5b] text-[11px] font-medium leading-[1.7] m-0">
            Pilih paket Wedding Content Creator yang paling sesuai, atau konsultasikan Undangan Digital melalui WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[15px] items-stretch">
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
                ESSENTIAL
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Paket 1</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                150K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#4e4c5b] text-[10px] leading-[1.55]">
                Untuk momen esensial yang ingin diabadikan dengan indah.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">1 Video recap</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">2 Konten</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">3 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">Google Drive</li>
              </ul>
            </div>
            <a href={WCC_CONTACT_LINK} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Pilih Paket 1 →
            </a>
          </article>

          <article className="min-h-[365px] p-[22px] border border-[#1d1c29] rounded-[15px] bg-[#1d1c29] text-white flex flex-col justify-between relative lg:-translate-y-2 lg:shadow-xl">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#ffc6a4]">
                MOST LOVED
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Paket 2</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                250K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#c3c1ce] text-[10px] leading-[1.55]">
                Pilihan terfavorit untuk meliput momen pernikahanmu.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">1 Vid prepare, 1 recap, 1 adat</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">2 Vid trend, 1 decor</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">4 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">Google Drive</li>
              </ul>
            </div>
            <a href={WCC_CONTACT_LINK} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Pilih Paket 2 →
            </a>
          </article>

          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
                COMPREHENSIVE
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Paket 3</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                350K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#4e4c5b] text-[10px] leading-[1.55]">
                Liputan penuh untuk semua prosesi di hari bahagiamu.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">2 Vid prepare, 1 recap, 1 beauty</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">1 Vid akad, 1 adat, 1 decor</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">2 Video trend</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">7 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">All Google Drive</li>
              </ul>
            </div>
            <a href={WCC_CONTACT_LINK} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Pilih Paket 3 →
            </a>
          </article>

          <article className="min-h-[365px] p-[22px] border border-[#c9c1e8] rounded-[15px] bg-[#e5ddff] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#6d3e78]">
                UNDANGAN ONLINE
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Undangan Digital Premium</h3>
              <p className="min-h-[42px] my-3 text-[#4e4c5b] text-[10px] leading-[1.55]">
                Undangan interaktif dan personal yang mudah dibagikan kepada tamu.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">Nama tamu tanpa batas</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">RSVP dan Google Maps</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">Galeri foto dan musik</li>
              </ul>
            </div>
            <a href={INVITATION_CONTACT_LINK} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Konsultasi via WhatsApp
            </a>
          </article>
        </div>

        <div className="mt-[40px] p-[20px] rounded-[15px] bg-white border border-[#dedce2] shadow-sm">
          <h3 className="text-[12px] font-bold mb-[12px] text-[#1d1c29] flex items-center gap-[6px]">
            <span className="text-[#b82e3c]">✦</span> Catatan paket WCC
          </h3>
          <ul className="text-[10px] text-[#4e4c5b] space-y-[6px] font-medium">
            <li>• Menggunakan device <strong className="text-[#1d1c29]">iPhone 11 Pro</strong>.</li>
            <li>• Untuk lokasi di <strong className="text-[#1d1c29]">luar Magetan</strong>, ada tambahan ongkir.</li>
            <li>• Bonus editan bersifat <strong className="text-[#1d1c29]">opsional</strong>.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
