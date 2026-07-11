"use client";

import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Pekerjaan WCC-nya luar biasa rapi! Momen-momen intim pas akad nikah kerekam semua dengan sudut pengambilan video yang Aesthetic. Hasil reels nya cepat selesai, H+1 sudah bisa kami upload di Instagram. Sangat recommended buat yang nikah di daerah Magetan!",
      author: "Riana & Farhan",
      location: "Magetan",
      rating: 5,
    },
    {
      quote:
        "Undangan digitalnya sangat eksklusif. Banyak teman memuji websitenya karena lagunya langsung keputar otomatis dengan mulus dan fiturnya lengkap banget, ada ucapan selamat langsung yang real-time. Harganya juga terjangkau dibanding kompetitor lain.",
      author: "Budi & Laras",
      location: "Jawa Timur",
      rating: 5,
    },
    {
      quote:
        "Pesan hang tags untuk souvenir pernikahan di titip.moment. Desainnya minimalis sesuai request, kertasnya tebal dan finishing cutting-nya presisi banget. Pelayanannya ramah dan pengerjaannya sangat tepat waktu. Sukses terus titip.moment!",
      author: "Putri & Danang",
      location: "Magetan",
      rating: 5,
    },
    {
      quote:
        "Hasil video Reels akad & resepsi dari WCC titip.moment benar-benar sinematik! Tone warnanya warm Aesthetic banget mirip film indie. Semua tamu terharu pas kami pasang di IG Story.",
      author: "Salsa & Daffa",
      location: "Madiun",
      rating: 5,
    },
    {
      quote:
        "Gak nyesel pilih undangan digital premium di sini. Pengerjaan cuma 2 hari, adminnya sabar banget waktu saya minta revisi foto berkali-kali. Peta lokasinya juga akurat.",
      author: "Kevin & Amel",
      location: "Ngawi",
      rating: 5,
    },
    {
      quote:
        "Saya pesan paket bundle WCC sekaligus Undangan Digital Web. Koordinasi tim lapangan sangat profesional dan hasil undangannya bisa langsung diakses tanpa buffering sama sekali.",
      author: "Denny & Mega",
      location: "Ponorogo",
      rating: 5,
    },
    {
      quote:
        "Hang tags suvenir kami rapi dan tebal. Desain bunganya elegan sekali dan warnanya tajam, tidak pudar. Membuat suvenir pernikahan kami terlihat jauh lebih mahal dan berkelas.",
      author: "Aditya & Vira",
      location: "Magetan",
      rating: 5,
    },
    {
      quote:
        "WCC-nya sangat sigap mengambil momen spontan yang tidak terduga. Kita malah tidak sadar sedang direkam tapi hasilnya alami banget, senyumnya gak kaku. Luar biasa pokoknya!",
      author: "Yoga & Tika",
      location: "Madiun",
      rating: 5,
    },
    {
      quote:
        "Desain undangan web minimalisnya berkelas banget, tidak norak. Musik latar instrumennya juga syahdu. Fitur e-gift sangat membantu keluarga menerima angpao digital secara aman.",
      author: "Gilang & Ratih",
      location: "Ngawi",
      rating: 5,
    },
    {
      quote:
        "Pelayanan cetak souvenir tags di titip.moment sangat responsif. Dikasih tali rami cadangan juga di paketnya. Kertas craft paper-nya kokoh dan Aesthetic sekali.",
      author: "Rio & Sinta",
      location: "Jawa Timur",
      rating: 5,
    },
  ];

  // Double the list to create a seamless infinite scrolling loop
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="py-24 bg-zinc-50 border-t border-zinc-200/60 overflow-hidden"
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
            Ulasan Klien
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Cerita Bahagia Bersama Kami
          </h2>
          <p className="text-zinc-700 font-medium">
            Apa kata mereka yang telah mempercayakan momen bahagianya kepada
            titip.moment?
          </p>
        </motion.div>
      </div>

      {/* Centered Marquee Container */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative w-full overflow-hidden rounded-3xl">
          {/* Soft edge masks for premium gradient blend */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-zinc-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-zinc-50 to-transparent z-10 pointer-events-none" />

          {/* Marquee Wrapper Row */}
          <div className="flex gap-6 animate-marquee py-4 w-max select-none">
            {doubledTestimonials.map((testi, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-zinc-200/80 shadow-sm flex flex-col justify-between w-[320px] sm:w-[360px] h-[240px] shrink-0"
              >
                <div>
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {Array.from({ length: testi.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 stroke-amber-400 inline"
                      />
                    ))}
                  </div>
                  <p className="text-zinc-700 text-xs sm:text-sm font-semibold leading-relaxed italic line-clamp-4">
                    &ldquo;{testi.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-zinc-200 pt-3 mt-auto">
                  <p className="text-xs sm:text-sm font-bold text-zinc-950">
                    {testi.author}
                  </p>
                  <p className="text-[10px] sm:text-xs text-zinc-500 font-bold">
                    {testi.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
