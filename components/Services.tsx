"use client";

import React from "react";
import Image from "next/image";
import { Camera, Heart, Mail, Tag } from "lucide-react";

const comingSoonClass =
  "after:content-['COMING_SOON'] after:absolute after:right-[12px] after:top-[12px] after:px-[8px] after:py-[6px] after:rounded-[4px] after:bg-[#10101a] after:text-white after:font-mono after:text-[8px] after:font-bold after:tracking-[0.5px]";

export default function Services() {
  return (
    <section id="services" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-[#10101a]/10 to-transparent pointer-events-none z-0" />
      <div className="w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] gap-[35px] items-start">
          <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
            01 / Layanan titip.moment
          </span>
          <div>
            <h2 className="max-w-[760px] m-0 font-serif font-extrabold text-[clamp(35px,4.3vw,58px)] leading-[1.04] tracking-[-2.6px]">
              Ceritakan hari bahagiamu lewat <em className="italic text-[#b82e3c]">WCC, photobooth, dan undangan digital.</em>
            </h2>
          </div>
          <p className="md:col-start-2 max-w-[540px] mt-[3px] mb-0 text-[#4e4c5b] text-[13px] leading-[1.75]">
            Saat ini kami menerima pemesanan Wedding Content Creator, Photobooth Digital (QR Camera &amp; Galeri Live), serta Undangan Digital untuk pasangan di Magetan dan sekitarnya. Hang Tags masih dalam tahap persiapan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:grid-rows-[235px_235px] gap-[14px] mt-[42px]">
          <article className="p-[22px] rounded-[16px] md:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col bg-[#10101a] text-white min-h-[220px] relative overflow-hidden group">
            <Image
              src="/images/wedding-preparation.jpg"
              alt="Persiapan pernikahan untuk layanan Wedding Content Creator"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover opacity-25 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10101a] via-[#10101a]/80 to-transparent pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <span className="block mb-auto font-mono text-[10px]">01 / WEDDING CONTENT CREATOR</span>
              <h3 className="my-[18px] font-serif font-bold text-[30px] leading-[1.08] tracking-[-1.3px]">
                Momen bergerak yang tetap terasa personal.
              </h3>
              <p className="m-0 text-[#bbb9c6] text-[10px] leading-[1.6]">
                Video recap, konten vertikal, dan momen di balik layar untuk pernikahanmu.
              </p>
              <a
                href="#pricing"
                aria-label="Lihat paket Wedding Content Creator"
                className="grid place-items-center w-[44px] h-[44px] mt-auto rounded-full bg-[#d92c3f] hover:bg-[#c02133] text-white text-[18px] hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                ↗
              </a>
            </div>
          </article>

          <article className="p-[22px] rounded-[16px] bg-[#e5ddff] text-[#10101a] relative overflow-hidden min-h-[195px] group">
            <Image
              src="/images/wedding-ceremony.jpg"
              alt="Ilustrasi layanan Undangan Digital"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block font-mono text-[10px] font-bold text-[#10101a]/80">02 / DIGITAL INVITATION</span>
              <Mail className="mt-[12px] w-[28px] h-[28px] text-[#10101a]" strokeWidth={2.2} aria-hidden="true" />
              <h3 className="my-[10px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">
                Undangan Digital yang personal.
              </h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">
                Dilengkapi RSVP, Google Maps, galeri foto, musik, dan nama tamu tanpa batas.
              </p>
              <a
                href="#pricing"
                className="inline-flex min-h-[44px] items-center mt-1 text-[10px] font-extrabold text-[#6d3e78] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d3e78]"
              >
                Lihat Undangan Digital →
              </a>
            </div>
          </article>

          <article className="p-[22px] rounded-[16px] bg-[#ffc6a4] text-[#10101a] relative overflow-hidden min-h-[195px] group">
            <Image
              src="/images/garden-wedding.jpg"
              alt="Ilustrasi Photobooth Digital QR"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-mono text-[10px] font-bold text-[#10101a]/80">03 / PHOTOBOOTH DIGITAL</span>
                <span className="px-[7px] py-[3px] rounded-[4px] bg-[#b82e3c] text-white font-mono text-[8px] font-bold tracking-[0.5px]">
                  QR LIVE
                </span>
              </div>
              <Camera className="mt-[12px] w-[28px] h-[28px] text-[#10101a]" strokeWidth={2.2} aria-hidden="true" />
              <h3 className="my-[10px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">
                Photobox di HP tamu &amp; galeri live.
              </h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">
                Scan QR tanpa aplikasi, bingkai photostrip, video ucapan, voice note &amp; galeri real-time.
              </p>
              <a
                href="https://photobooth.titipmoment.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center mt-1 text-[10px] font-extrabold text-[#b82e3c] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b82e3c]"
              >
                Buka Web Photobooth ↗
              </a>
            </div>
          </article>

          <article className={`p-[22px] rounded-[16px] bg-[#dedde6] text-[#10101a] relative overflow-hidden min-h-[195px] group ${comingSoonClass}`}>
            <Image
              src="/images/wedding-rings.jpg"
              alt="Ilustrasi Hang Tags"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover opacity-[0.08] mix-blend-multiply group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block font-mono text-[10px] font-bold text-[#10101a]/80">04 / HANG TAGS</span>
              <Tag className="mt-[12px] w-[28px] h-[28px] text-[#10101a]" strokeWidth={2.2} aria-hidden="true" />
              <h3 className="my-[10px] text-[15px] font-extrabold text-[#10101a] tracking-[-0.6px]">Detail kecil untuk melengkapi hari spesial.</h3>
              <p className="m-0 text-[#2a2836] text-[10px] font-semibold leading-[1.6]">Layanan ini masih dalam tahap persiapan.</p>
            </div>
          </article>

          <article className="p-[22px] rounded-[16px] bg-[#d92c3f] text-white relative overflow-hidden min-h-[195px] group">
            <Image
              src="/images/wedding-detail.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover opacity-15 mix-blend-overlay group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
            />
            <div className="relative z-10">
              <span className="block font-mono text-[10px] font-bold text-white/90">WITH LOVE, ALWAYS.</span>
              <Heart className="mt-[14px] w-[32px] h-[32px] text-white fill-white" aria-hidden="true" />
              <h3 className="my-[12px] text-[15px] font-extrabold tracking-[-0.6px]">Made with feelings.</h3>
              <p className="m-0 text-white/95 text-[10px] font-semibold leading-[1.6]">Bukan sekadar cantik di layar.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
