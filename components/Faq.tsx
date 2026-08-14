"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Bagaimana cara memesan layanan WCC titip.moment?",
      a: "Hubungi kami melalui WhatsApp, ceritakan tanggal dan konsep acara pernikahanmu, lalu kami akan mengonfirmasi ketersediaan jadwal tim WCC."
    },
    {
      q: "Berapa lama proses hasil video WCC selesai?",
      a: "Seluruh hasil video vertikal dan Reels yang sudah di-edit estetik akan selesai dalam 1–2 hari kerja, plus semua berkas foto/video asli (raw footage) dikirimkan via Google Drive."
    },
    {
      q: "Apa saja paket Wedding Content Creator yang tersedia?",
      a: "Tersedia 3 paket: Paket 1 (150K) — 1 video recap, 2 konten, 3 jam standby + Google Drive. Paket 2 (250K) — 1 video prepare, 1 recap, 1 adat, 2 trend, 1 decor, 4 jam standby + Google Drive. Paket 3 (350K) — 2 video prepare, 1 recap, 1 beauty, 1 akad, 1 adat, 1 decor, 2 video trend, 7 jam standby + all Google Drive. Semua paket menggunakan iPhone 11 Pro."
    },
    {
      q: "Apakah layanan WCC tersedia di luar area Magetan?",
      a: "Tentu tersedia! Untuk acara di luar area Magetan (seperti Madiun, Ngawi, Ponorogo, dll), akan dikenakan tambahan biaya ongkir yang didiskusikan terlebih dahulu."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      {/* Aesthetic distinct background photo overlay */}
      <img
        src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1800&q=85"
        alt="FAQ section background"
        className="absolute inset-0 w-full h-full object-cover opacity-12 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 max-w-[840px] mx-auto px-[18px]">
        <div className="text-center mb-[42px]">
          <span className="inline-flex items-center gap-[7px] px-[12px] py-[6px] rounded-full bg-[#ff5d6c]/10 text-[#ff5d6c] font-mono text-[10px] font-bold tracking-[1.1px] uppercase mb-3">
            ✦ Need to know
          </span>
          <h2 className="my-[10px] font-serif font-extrabold text-[clamp(40px,4.5vw,56px)] leading-none tracking-[-2.6px] text-[#1d1c29]">
            Questions, answered.
          </h2>
          <p className="text-[#575565] text-[13px] font-medium max-w-[480px] mx-auto leading-relaxed">
            Hal-hal kecil yang mungkin ingin kamu tanyakan sebelum memulai cerita bersama kami.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-[18px] bg-white/95 backdrop-blur-sm border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? "border-[#ff5d6c]/40 shadow-[0_8px_30px_rgba(255,93,108,0.1)]" 
                    : "border-[#e8e6ed] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-[14px_20px] text-[13px] md:text-[14px] font-bold text-[#1d1c29] flex items-center justify-between select-none border-none bg-transparent cursor-pointer"
                >
                  <span className={`flex items-center gap-2.5 pr-4 transition-colors duration-300 ${isOpen ? "text-[#ff5d6c]" : ""}`}>
                    <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${isOpen ? "bg-[#ff5d6c]" : "bg-[#ff5d6c]/60"}`} />
                    {faq.q}
                  </span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isOpen ? "bg-[#ff5d6c] text-white rotate-45" : "bg-[#f8f6f2] text-[#ff5d6c]"
                  }`}>
                    <Plus className="w-3.5 h-3.5 transition-transform duration-300" />
                  </span>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-[16px] px-[20px]" : "grid-rows-[0fr] opacity-0 pb-0 px-[20px]"
                  }`}
                >
                  <div className="overflow-hidden border-t border-[#f3f2f6] pt-2.5 text-[#575565] text-[12px] md:text-[13px] leading-[1.65]">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
