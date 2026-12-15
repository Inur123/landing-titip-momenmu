"use client";

import React from "react";
import Image from "next/image";
import { Camera, Mail } from "lucide-react";

interface PricingProps {
  WCC_CONTACT_LINK: string;
  INVITATION_CONTACT_LINK: string;
}

const PHOTOBOOTH_URL = "https://photobooth.titipmoment.id/";

const buttonClass =
  "w-full min-h-[44px] mt-[6px] px-[11px] py-[11px] rounded-[10px] bg-[#d92c3f] hover:bg-[#c02133] text-white text-[9px] font-extrabold text-center transition-colors inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d92c3f]";

export default function Pricing({
  WCC_CONTACT_LINK,
  INVITATION_CONTACT_LINK,
}: PricingProps) {
  const getWccPackageLink = (packageName: string) => {
    const match = WCC_CONTACT_LINK.match(/wa\.me\/([0-9]+)/);
    const phone = match ? match[1] : "6285706637146";
    return `https://wa.me/${phone}?text=${encodeURIComponent(
      `Halo titip.moment, saya ingin pesan layanan Wedding Content Creator (${packageName}).`,
    )}`;
  };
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
              WCC, photobooth,<br />atau undangan digital.
            </h2>
          </div>
          <p className="max-w-[380px] text-[#4e4c5b] text-[11px] font-medium leading-[1.7] m-0">
            Pilih paket Wedding Content Creator, buka layanan Photobooth Digital (QR Camera &amp; Galeri Live), atau konsultasikan Undangan Digital.
          </p>
        </div>

        {/* Subheader 1: WCC Packages */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-[16px]">
          <span className="inline-flex items-center gap-[6px] px-[10px] py-[5px] rounded-full bg-[#1d1c29] text-white font-mono text-[9px] font-bold tracking-[0.8px] uppercase">
            ✦ Wedding Content Creator
          </span>
          <span className="inline-flex items-center gap-[6px] px-[10px] py-[5px] rounded-full bg-[#b82e3c]/10 text-[#b82e3c] font-mono text-[9px] font-bold tracking-[0.6px] uppercase">
            Include: Free Transport &lt; 10 km
          </span>
        </div>

        {/* Paket WCC (3 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[15px] items-stretch">
          {/* Silver Package */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
                ESSENTIAL
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Silver Package</h3>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-[27px] font-extrabold tracking-[-1.5px]">200K</span>
                <span className="text-[12px] font-bold line-through decoration-[#d92c3f] decoration-[1.5px] text-[#7a7888]">
                  260K
                </span>
                <small className="text-[9px] font-normal tracking-normal text-[#4e4c5b]">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#4e4c5b] text-[10px] leading-[1.55]">
                Pilihan ringkas untuk mengabadikan momen inti acaramu dengan proses editing cepat.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">2 jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">1 video trend by request</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">Editing kurang dari 24 jam</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">All raw video</li>
              </ul>
            </div>
            <a
              href={getWccPackageLink("Silver Package")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              Pilih Silver Package →
            </a>
          </article>

          {/* Gold Package */}
          <article className="min-h-[365px] p-[22px] border border-[#1d1c29] rounded-[15px] bg-[#1d1c29] text-white flex flex-col justify-between relative lg:-translate-y-2 lg:shadow-xl">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#ffc6a4]">
                MOST LOVED
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Gold Package</h3>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-[27px] font-extrabold tracking-[-1.5px]">300K</span>
                <span className="text-[12px] font-bold line-through decoration-[#ff6b7a] decoration-[1.5px] text-[#9b98ac]">
                  360K
                </span>
                <small className="text-[9px] font-normal tracking-normal text-[#c3c1ce]">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#c3c1ce] text-[10px] leading-[1.55]">
                Pilihan favorit dengan durasi standby lebih leluasa dan lebih banyak video editan.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">4 jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">1 video trend by request</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">5 video editan</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ffc6a4]">All raw video</li>
              </ul>
            </div>
            <a
              href={getWccPackageLink("Gold Package")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              Pilih Gold Package →
            </a>
          </article>

          {/* Platinum Package */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
                FULL COVERAGE
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Platinum Package</h3>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-[27px] font-extrabold tracking-[-1.5px]">450K</span>
                <span className="text-[12px] font-bold line-through decoration-[#d92c3f] decoration-[1.5px] text-[#7a7888]">
                  500K
                </span>
                <small className="text-[9px] font-normal tracking-normal text-[#4e4c5b]">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#4e4c5b] text-[10px] leading-[1.55]">
                Liputan penuh sepanjang rangkaian acara untuk dokumentasi momen yang paling lengkap.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">7 jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">2 video trend by request</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">5+ video editan</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">All raw video</li>
              </ul>
            </div>
            <a
              href={getWccPackageLink("Platinum Package")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              Pilih Platinum Package →
            </a>
          </article>
        </div>

        {/* Layanan Digital (Photobooth Digital & Undangan Digital) — Tanpa Hardcode Harga */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px] mt-[15px] items-stretch">
          <article
            id="photobooth"
            className="p-[22px] border border-[#f0b492] rounded-[15px] bg-[#ffc6a4] text-[#1d1c29] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#b82e3c]">
                  PHOTOBOOTH QR LIVE
                </span>
                <Camera className="w-4 h-4 text-[#b82e3c]" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <h3 className="my-[9px] text-[16px] font-bold">Photobooth Digital &amp; Galeri Live</h3>
              <p className="my-2 text-[#2a2836] text-[10px] leading-[1.6]">
                Photobox mandiri langsung dari browser HP tamu tanpa sewa mesin fisik dan tanpa instal aplikasi. Lihat daftar paket &amp; harga terbaru langsung di web Photobooth.
              </p>
              <ul className="p-0 my-[14px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">Scan QR acara langsung dari HP tamu</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">Bingkai photostrip, video ucapan, voice note &amp; doa</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#b82e3c]">Galeri live real-time &amp; unduh arsip dokumentasi</li>
              </ul>
            </div>
            <a href={PHOTOBOOTH_URL} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Lihat Paket di Web Photobooth ↗
            </a>
          </article>

          <article className="p-[22px] border border-[#c9c1e8] rounded-[15px] bg-[#e5ddff] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-[1.1px] uppercase text-[#6d3e78]">
                  UNDANGAN ONLINE
                </span>
                <Mail className="w-4 h-4 text-[#6d3e78]" strokeWidth={2.2} aria-hidden="true" />
              </div>
              <h3 className="my-[9px] text-[16px] font-bold">Undangan Digital Premium</h3>
              <p className="my-2 text-[#4e4c5b] text-[10px] leading-[1.6]">
                Undangan interaktif dan personal yang mudah dibagikan kepada tamu. Konsultasikan desain serta fitur sesuai konsep acaramu.
              </p>
              <ul className="p-0 my-[14px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">Nama tamu tanpa batas</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">RSVP dan Google Maps</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#6d3e78]">Galeri foto dan musik</li>
              </ul>
            </div>
            <a href={INVITATION_CONTACT_LINK} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              Konsultasi via WhatsApp →
            </a>
          </article>
        </div>

        {/* Catatan Paket WCC */}
        <div className="mt-[25px] p-[20px] rounded-[15px] bg-white border border-[#dedce2] shadow-sm">
          <h3 className="text-[12px] font-bold mb-[12px] text-[#1d1c29] flex items-center gap-[6px]">
            <span className="text-[#b82e3c]">✦</span> Catatan &amp; Ketentuan Paket WCC
          </h3>
          <ul className="text-[10px] text-[#4e4c5b] space-y-[6px] font-medium">
            <li>• Pengambilan gambar menggunakan perangkat <strong className="text-[#1d1c29]">iPhone 11 Pro</strong>.</li>
            <li>• Seluruh paket sudah termasuk <strong className="text-[#1d1c29]">gratis biaya transportasi untuk jarak kurang dari 10 km</strong>.</li>
            <li>• Untuk lokasi acara dengan jarak lebih dari 10 km, penyesuaian biaya transportasi dapat dikonsultasikan melalui WhatsApp.</li>
            <li>• Seluruh file <strong className="text-[#1d1c29]">raw video</strong> dan hasil editan dikirimkan melalui <strong className="text-[#1d1c29]">Google Drive</strong>.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
