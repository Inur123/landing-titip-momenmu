"use client";

import React, { useState } from "react";
import Image from "next/image";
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
      a: "Proses editing video dilakukan dengan cepat — tersedia penyelesaian kurang dari 24 jam (hingga 1–2 hari kerja untuk jumlah editan lebih banyak). Seluruh file raw video dan hasil editan dikirimkan melalui Google Drive."
    },
    {
      q: "Apa saja paket Wedding Content Creator yang tersedia?",
      a: "Tersedia tiga paket WCC: Silver Package (200K — 2 jam standby, 1 trend by request, editing kurang dari 24 jam, all raw video), Gold Package (300K — 4 jam standby, 1 trend by request, 5 edit video, all raw video), dan Platinum Package (450K — 7 jam standby, 2 trend by request, 5+ edit video, all raw video). Seluruh paket sudah termasuk gratis biaya transportasi untuk jarak kurang dari 10 km."
    },
    {
      q: "Apa itu layanan Photobooth Digital titip.moment?",
      a: "Photobooth Digital adalah layanan photobox berbasis QR dan galeri live real-time tanpa sewa mesin fisik dan tanpa instal aplikasi. Tamu cukup scan QR dari HP untuk berfoto photostrip berbingkai, merekam video ucapan, voice note, dan doa. Informasi detail fitur, pilihan paket, dan harga terbaru dapat dilihat langsung di photobooth.titipmoment.id."
    },
    {
      q: "Apa saja yang tersedia di Undangan Digital titip.moment?",
      a: "Undangan Digital mencakup nama tamu tanpa batas, RSVP, Google Maps, galeri foto, dan musik. Hubungi kami melalui WhatsApp untuk konsultasi desain dan detail pemesanan."
    },
    {
      q: "Apakah layanan WCC tersedia di luar area Magetan?",
      a: "Tersedia. Seluruh paket WCC sudah termasuk gratis biaya transportasi untuk lokasi acara dengan jarak kurang dari 10 km. Untuk jarak lebih dari 10 km atau di luar area Magetan, penyesuaian biaya transportasi dapat dikonsultasikan terlebih dahulu melalui WhatsApp."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      {/* Aesthetic distinct background photo overlay */}
      <Image
        src="/images/wedding-sunset.jpg"
        alt="FAQ section background"
        fill
        sizes="100vw"
        className="object-cover opacity-12 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 max-w-[840px] mx-auto px-[18px]">
        <div className="text-center mb-[42px]">
          <span className="inline-flex items-center gap-[7px] px-[12px] py-[6px] rounded-full bg-[#b82e3c]/10 text-[#b82e3c] font-mono text-[10px] font-bold tracking-[1.1px] uppercase mb-3">
            ✦ Need to know
          </span>
          <h2 className="my-[10px] font-serif font-extrabold text-[clamp(40px,4.5vw,56px)] leading-none tracking-[-2.6px] text-[#1d1c29]">
            Questions, answered.
          </h2>
          <p className="text-[#4e4c5b] text-[13px] font-medium max-w-[480px] mx-auto leading-relaxed">
            Jawaban seputar paket WCC, Photobooth Digital, dan pemesanan Undangan Digital titip.moment.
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
                    ? "border-[#b82e3c]/40 shadow-[0_8px_30px_rgba(184,46,60,0.1)]" 
                    : "border-[#e8e6ed] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-[14px_20px] text-[13px] md:text-[14px] font-bold text-[#1d1c29] flex items-center justify-between select-none border-none bg-transparent cursor-pointer"
                >
                  <span className={`flex items-center gap-2.5 pr-4 transition-colors duration-300 ${isOpen ? "text-[#b82e3c]" : ""}`}>
                    <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${isOpen ? "bg-[#b82e3c]" : "bg-[#b82e3c]/60"}`} />
                    {faq.q}
                  </span>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isOpen ? "bg-[#d92c3f] text-white rotate-45" : "bg-[#f8f6f2] text-[#b82e3c]"
                  }`}>
                    <Plus className="w-3.5 h-3.5 transition-transform duration-300" />
                  </span>
                </button>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-[16px] px-[20px]" : "grid-rows-[0fr] opacity-0 pb-0 px-[20px]"
                  }`}
                >
                  <div className="overflow-hidden border-t border-[#f3f2f6] pt-2.5 text-[#4e4c5b] text-[12px] md:text-[13px] leading-[1.65]">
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
