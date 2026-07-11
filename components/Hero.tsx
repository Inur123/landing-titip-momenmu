"use client";

import React from "react";
import { Sparkles, Video, Mail } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  CONTACT_LINK: string;
  handleScrollTo: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    id: string,
  ) => void;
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

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Hero({ CONTACT_LINK, handleScrollTo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative pt-6 pb-16 md:pt-10 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-white"
    >
      {/* Soft Background Blobs */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-red-100 rounded-full blur-[120px] opacity-65 -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-orange-100 rounded-full blur-[100px] opacity-50 -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div
            className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 bg-red-50 text-[#D92525] rounded-full text-xs font-bold uppercase tracking-wider border border-red-100"
            variants={fadeInUp}
          >
            <Sparkles className="w-3.5 h-3.5" /> Spesialis Momen Pernikahan
            Aesthetic
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-tight"
            variants={fadeInUp}
          >
            Abadikan Setiap{" "}
            <span className="text-[#D92525]">Momen Berharga</span> Pernikahanmu
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-zinc-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            variants={fadeInUp}
          >
            Kami menghadirkan layanan{" "}
            <strong className="text-zinc-900 font-bold">
              Wedding Content Creator (WCC)
            </strong>{" "}
            Aesthetic,{" "}
            <strong className="text-zinc-900 font-bold">
              Undangan Digital Web Premium
            </strong>
            , serta{" "}
            <strong className="text-zinc-900 font-bold">
              Hang Tags Modern
            </strong>{" "}
            di Magetan & Jawa Timur.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
            variants={fadeInUp}
          >
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D92525] hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all text-center shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer border-none block"
            >
              Pesan Sekarang
            </a>
            <button
              onClick={(e) => handleScrollTo(e, "portfolio")}
              className="bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-800 px-8 py-4 rounded-full font-bold transition-all text-center shadow-sm cursor-pointer"
            >
              Lihat Portfolio
            </button>
          </motion.div>

          {/* Micro Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-200 mt-4 max-w-md mx-auto lg:mx-0"
            variants={fadeInUp}
          >
            <div>
              <p className="text-2xl font-black text-zinc-950">100%</p>
              <p className="text-xs text-zinc-600 font-bold">
                Aesthetic & Kreatif
              </p>
            </div>
            <div>
              <p className="text-2xl font-black text-zinc-950">Fast</p>
              <p className="text-xs text-zinc-600 font-bold">
                Pengerjaan Cepat
              </p>
            </div>
            <div>
              <p className="text-2xl font-black text-zinc-950">Magetan</p>
              <p className="text-xs text-zinc-600 font-bold">
                Jawa Timur & Sekitarnya
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual Showcase (Mockups) */}
        <motion.div
          className="lg:col-span-5 relative flex justify-center"
          initial="hidden"
          animate="visible"
          variants={slideInRight}
        >
          <div className="relative w-full max-w-[340px] aspect-[9/16] bg-zinc-900 rounded-[40px] p-3 shadow-2xl border-4 border-zinc-800">
            {/* Speaker / Notch */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-800 rounded-full z-20 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-zinc-900" />
            </div>

            {/* Phone Content Screen */}
            <div className="w-full h-full rounded-[30px] overflow-hidden relative bg-[#FAF8F5] select-none">
              {/* Simulated Web Invitation Header */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 z-10" />

              {/* Screen background */}
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=400&auto=format&fit=crop"
                alt="Wedding BTS mockup"
                className="object-cover w-full h-full"
              />

              {/* Simulated Content Overlay */}
              <div className="absolute bottom-6 left-5 right-5 z-20 text-white flex flex-col gap-2">
                <div className="bg-[#D92525] text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded self-start">
                  Live Demo
                </div>
                <h4 className="text-lg font-bold leading-tight">
                  Anisa & Rizky
                </h4>
                <p className="text-xs text-zinc-200">
                  The Wedding | 12.12.2026
                </p>

                {/* Miniature RSVP Button */}
                <div className="mt-2 py-2 bg-white/20 backdrop-blur text-center text-xs font-semibold rounded-full border border-white/20">
                  Buka Undangan
                </div>
              </div>
            </div>

            {/* Float badge 1 */}
            <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-6 bg-white p-3.5 rounded-2xl shadow-lg border border-zinc-200 flex items-center gap-3 animate-bounce duration-1000 z-30">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-[#D92525]">
                <Video className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-600 font-bold leading-none">
                  Wedding Content Creator
                </p>
                <p className="text-xs font-extrabold text-zinc-900 mt-1">
                  Reels Ready
                </p>
              </div>
            </div>

            {/* Float badge 2 */}
            <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-6 bg-white p-3.5 rounded-2xl shadow-lg border border-zinc-200 flex items-center gap-3 z-30">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-600 font-bold leading-none">
                  Undangan Web
                </p>
                <p className="text-xs font-extrabold text-zinc-900 mt-1">
                  Interaktif & Musik
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
