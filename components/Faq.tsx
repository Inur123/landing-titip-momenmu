"use client";

import React, { useState } from "react";
import { Info, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Faq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Bagaimana cara kerja Wedding Content Creator (WCC)?",
      a: "WCC bertugas mendokumentasikan momen-momen spontan di balik layar menggunakan HP premium (iPhone/Android High-end) agar hasilnya langsung dapat digunakan untuk media sosial seperti Reels atau TikTok. Kami bekerja sama berdampingan dengan vendor fotografer utama Anda tanpa mengganggu jalannya acara."
    },
    {
      q: "Berapa lama proses pembuatan Undangan Digital?",
      a: "Pengerjaan undangan digital web berkisar antara 2 sampai 4 hari kerja setelah semua data pernikahan (nama pengantin, foto, tanggal, dsb.) lengkap dikirimkan ke kami."
    },
    {
      q: "Apakah bisa request tema desain kustom untuk Hang Tags?",
      a: "Tentu saja! Kami melayani pembuatan hang tags dengan desain kustom yang disesuaikan dengan tema utama warna dan gaya pernikahan Anda agar terlihat senada."
    },
    {
      q: "Di mana saja area jangkauan layanan titip.moment?",
      a: "Untuk layanan fisik/on-site seperti Wedding Content Creator (WCC), kami melayani area Magetan, Jawa Timur, dan sekitarnya (seperti Madiun, Ponorogo, Ngawi). Sedangkan untuk Undangan Digital Web, kami dapat melayani pesanan dari seluruh Indonesia secara online."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white border-t border-zinc-200/60">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          className="text-center flex flex-col gap-3 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <span className="text-xs font-bold tracking-widest text-[#D92525] uppercase">Pertanyaan Umum</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Sering Ditanyakan (FAQ)
          </h2>
          <p className="text-zinc-700 font-medium">
            Berikut adalah beberapa jawaban atas pertanyaan umum seputar layanan kami.
          </p>
        </motion.div>

        <motion.div 
          className="space-y-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <motion.div 
                key={idx} 
                className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 shadow-sm overflow-hidden"
                variants={fadeInUp}
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer border-none bg-transparent"
                >
                  <h4 className="text-base font-extrabold text-zinc-950 flex items-center gap-2.5 pr-4 select-none">
                    <Info className="w-4 h-4 text-[#D92525] shrink-0" />
                    {faq.q}
                  </h4>
                  <ChevronDown 
                    className={`w-5 h-5 text-zinc-500 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#D92525]" : ""
                    }`} 
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-zinc-700 font-semibold leading-relaxed pl-6.5 pt-3.5 border-t border-zinc-200/50 mt-3.5">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
