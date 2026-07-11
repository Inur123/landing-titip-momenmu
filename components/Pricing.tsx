"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface PricingProps {
  CONTACT_LINK: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Pricing({ CONTACT_LINK }: PricingProps) {
  return (
    <section
      id="pricing"
      className="py-24 bg-zinc-50 border-t border-b border-zinc-200/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="text-xs font-bold tracking-widest text-[#D92525] uppercase">
            Pricelist / Biaya
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Investasi Terbaik untuk Pernikahanmu
          </h2>
          <p className="text-zinc-700 font-medium">
            Pilihan paket transparan dengan harga bersahabat dan kualitas visual
            kelas satu.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* WCC Package */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm flex flex-col relative overflow-hidden"
            variants={fadeInUp}
          >
            <div className="absolute top-0 right-0 bg-[#D92525] text-white text-[10px] font-bold px-3 py-1 uppercase rounded-bl-xl tracking-wider">
              Populer
            </div>
            <div className="mb-6">
              <span className="text-xs font-bold text-[#D92525] uppercase tracking-wider block mb-1">
                Paket Creator
              </span>
              <h3 className="text-xl font-bold text-zinc-950">
                Wedding Content Creator
              </h3>
            </div>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-zinc-500 text-sm font-bold">Mulai</span>
              <span className="text-3xl font-extrabold text-zinc-950">
                Rp 350.000
              </span>
              <span className="text-zinc-500 text-sm font-semibold">
                / event
              </span>
            </div>
            <p className="text-zinc-600 text-sm font-medium mb-6">
              Cocok untuk mengabadikan momen spontan & raw aesthetic tanpa
              membebani budget utama.
            </p>
            <ul className="space-y-3 mb-8 text-sm text-zinc-700 font-semibold flex-grow">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> 4-5 Jam Coverage
                Live di Lokasi
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> 1-2 Video
                Reels/TikTok Jadi (Edited)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> Semua Raw Momen via
                Drive
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> Koordinasi dengan
                WO & Fotografer
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#D92525] text-white py-3 rounded-full text-center font-bold hover:bg-red-700 transition-colors text-sm cursor-pointer border-none block"
            >
              Pesan Paket Creator
            </a>
          </motion.div>

          {/* Digital Invitation Package */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm flex flex-col relative overflow-hidden"
            variants={fadeInUp}
          >
            <div className="mb-6">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block mb-1">
                Paket Web
              </span>
              <h3 className="text-xl font-bold text-zinc-950">
                Undangan Digital Premium
              </h3>
            </div>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-zinc-500 text-sm font-bold">Mulai</span>
              <span className="text-3xl font-extrabold text-zinc-950">
                Rp 99.000
              </span>
              <span className="text-zinc-500 text-sm font-semibold">
                / link
              </span>
            </div>
            <p className="text-zinc-600 text-sm font-medium mb-6">
              Undangan web modern responsif dengan fitur super lengkap untuk
              disebar ke ribuan tamu.
            </p>
            <ul className="space-y-3 mb-8 text-sm text-zinc-700 font-semibold flex-grow">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Masa Aktif
                Undangan 1 Tahun
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Kirim Unlimited
                Nama Tamu
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Premium Background
                Music
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Navigasi Google
                Maps & RSVP
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Galeri Foto &
                Kolom Amplop Digital
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#D92525] text-white py-3 rounded-full text-center font-bold hover:bg-red-700 transition-colors text-sm cursor-pointer border-none block"
            >
              Pilih Undangan Web
            </a>
          </motion.div>

          {/* Hang Tags Package */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm flex flex-col relative overflow-hidden"
            variants={fadeInUp}
          >
            <div className="mb-6">
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
                Paket Cetak
              </span>
              <h3 className="text-xl font-bold text-zinc-950">
                Hang Tags & Souvenir Card
              </h3>
            </div>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-zinc-500 text-sm font-bold">Mulai</span>
              <span className="text-3xl font-extrabold text-zinc-950">
                Rp 75.000
              </span>
              <span className="text-zinc-500 text-sm font-semibold">
                / 100 pcs
              </span>
            </div>
            <p className="text-zinc-600 text-sm font-medium mb-6">
              Desain kustom eksklusif yang dicetak di atas kertas tebal premium
              bertekstur Aesthetic.
            </p>
            <ul className="space-y-3 mb-8 text-sm text-zinc-700 font-semibold flex-grow">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Custom Desain
                Sesuai Tema Acara
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Bahan Art
                Paper/Linen Tebal
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Dilengkapi Lubang &
                Tali Aesthetic
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Pengerjaan Cepat
                (3-5 Hari)
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#D92525] text-white py-3 rounded-full text-center font-bold hover:bg-red-700 transition-colors text-sm cursor-pointer border-none block"
            >
              Pesan Hang Tags
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
