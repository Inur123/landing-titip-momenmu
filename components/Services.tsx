"use client";

import React from "react";
import { Video, Mail, Tag, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServicesProps {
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

export default function Services({ CONTACT_LINK }: ServicesProps) {
  return (
    <section
      id="services"
      className="py-24 bg-zinc-50 border-t border-zinc-200/60"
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
            Layanan Unggulan
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Apa Saja yang Kami Sediakan?
          </h2>
          <p className="text-zinc-700 font-medium">
            Dari video media sosial Aesthetic hingga media undangan interaktif
            dan cetak souvenir terbaik.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Card 1: WCC */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            variants={fadeInUp}
          >
            <div className="w-14 h-14 bg-red-50 text-[#D92525] rounded-2xl flex items-center justify-center mb-6">
              <Video className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-zinc-950 mb-3">
              Wedding Content Creator
            </h3>
            <p className="text-zinc-600 text-sm font-medium leading-relaxed mb-6 flex-grow">
              Spesialis perekaman video vertikal Aesthetic (Instagram Reels &
              TikTok) di hari pernikahan Anda. Kami menangkap setiap emosi,
              canda tawa, dan detail *behind-the-scenes* secara spontan dan siap
              diunggah dengan musik kekinian.
            </p>
            <ul className="space-y-2 mb-8 text-sm text-zinc-700 font-semibold">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> Video Vertikal HD
                (Reels/TikTok)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> Editan Kilat 1-2
                Hari Jadi
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D92525]" /> Pengambilan Momen
                Kreatif & Raw Files
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D92525] hover:text-red-700 font-bold text-sm inline-flex items-center gap-1 group cursor-pointer"
            >
              Pesan Layanan WCC
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Card 2: Undangan Digital */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            variants={fadeInUp}
          >
            <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Mail className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-zinc-950 mb-3">
              Undangan Digital Web
            </h3>
            <p className="text-zinc-600 text-sm font-medium leading-relaxed mb-6 flex-grow">
              Bagikan kebahagiaan Anda secara instan dan eksklusif. Undangan
              website interaktif lengkap dengan foto/video galeri, sistem RSVP
              real-time, integrasi peta lokasi, musik latar, buku tamu digital,
              serta e-gift (amplop digital).
            </p>
            <ul className="space-y-2 mb-8 text-sm text-zinc-700 font-semibold">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Domain Khusus &
                Nama Tamu Kustom
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> RSVP & Ucapan
                Selamat Real-Time
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-orange-600" /> Galeri Foto,
                Video, & Penunjuk Arah
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-700 font-bold text-sm inline-flex items-center gap-1 group cursor-pointer"
            >
              Buat Undangan Web
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Card 3: Hang Tags */}
          <motion.div
            className="bg-white rounded-3xl p-8 border border-zinc-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            variants={fadeInUp}
          >
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <Tag className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-zinc-950 mb-3">
              Modern Hang Tags
            </h3>
            <p className="text-zinc-600 text-sm font-medium leading-relaxed mb-6 flex-grow">
              Cetak label kartu souvenir dan undangan fisik dengan desain kustom
              yang minimalis dan premium. Menambah nilai Aesthetica untuk
              souvenir pernikahan, hantaran, kado pengiring pengantin, maupun
              perlengkapan dekorasi lainnya.
            </p>
            <ul className="space-y-2 mb-8 text-sm text-zinc-700 font-semibold">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Desain Eksklusif &
                Kertas Tebal Premium
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Pilihan Cutting &
                Finishing Elegan
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-600" /> Sangat Cocok untuk
                Souvenir Pernikahan
              </li>
            </ul>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 font-bold text-sm inline-flex items-center gap-1 group cursor-pointer"
            >
              Lihat Desain Hang Tags
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
