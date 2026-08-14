"use client";

import React from "react";

interface PricingProps {
  CONTACT_LINK: string;
}

export default function Pricing({ CONTACT_LINK }: PricingProps) {
  return (
    <section id="pricing" className="py-[70px] md:py-[104px] bg-[#f8f6f2] relative overflow-hidden">
      {/* Aesthetic distinct background photo overlay */}
      <img
        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=85"
        alt="Pricing section background"
        className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none mix-blend-multiply"
      />
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#eceaf2] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto">
        <div className="flex justify-between items-end gap-[20px] mb-[35px] max-sm:flex-col max-sm:items-start">
          <div>
            <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
              03 — Pilih cara bercerita
            </span>
            <h2 className="mt-[10px] mb-0 font-serif font-extrabold text-[clamp(34px,4vw,53px)] leading-none tracking-[-2px] text-[#1d1c29]">
              Find your<br />perfect match.
            </h2>
          </div>
          <p className="max-w-[310px] text-[#3d3b4a] text-[11px] font-medium leading-[1.7] m-0">
            Paket yang fleksibel untuk cerita sederhana hingga hari pernikahan yang penuh kejutan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px]">
          {/* Paket 1 */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
                ESSENTIAL
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Paket 1</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                150K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#777586] text-[10px] leading-[1.55]">
                Untuk momen esensial yang ingin diabadikan dengan indah.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">1 Video recap</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">2 Konten</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">3 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Google Drive</li>
              </ul>
            </div>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#ff5d6c] hover:bg-[#ea4e5e] text-white text-[9px] font-extrabold text-center transition-all inline-block"
            >
              Pilih Paket 1 →
            </a>
          </article>

          {/* Paket 2 */}
          <article className="min-h-[365px] p-[22px] border border-[#1d1c29] rounded-[15px] bg-[#1d1c29] text-white flex flex-col justify-between relative transform lg:-translate-y-2 lg:shadow-xl">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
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
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">1 Vid prepare, 1 recap, 1 adat</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">2 Vid trend, 1 decor</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">4 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">Google Drive</li>
              </ul>
            </div>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#ff5d6c] hover:bg-[#ea4e5e] text-white text-[9px] font-extrabold text-center transition-all inline-block"
            >
              Pilih Paket 2 →
            </a>
          </article>

          {/* Paket 3 */}
          <article className="min-h-[365px] p-[22px] border border-[#dedce2] rounded-[15px] bg-[#f7f6f8] text-[#1d1c29] flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ff5d6c]">
                COMPREHENSIVE
              </span>
              <h3 className="my-[9px] text-[15px] font-bold">Paket 3</h3>
              <div className="text-[27px] font-extrabold tracking-[-1.5px]">
                350K <small className="text-[9px] font-normal tracking-normal">/ event</small>
              </div>
              <p className="min-h-[42px] my-3 text-[#777586] text-[10px] leading-[1.55]">
                Liputan penuh untuk semua prosesi di hari bahagiamu.
              </p>
              <ul className="p-0 my-[15px] list-none text-[9px] leading-[2]">
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">2 Vid prepare, 1 recap, 1 beauty</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">1 Vid akad, 1 adat, 1 decor</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">2 Video trend</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">7 Jam standby</li>
                <li className="before:content-['✦'] before:mr-[7px] before:text-[#ff5d6c]">All Google Drive</li>
              </ul>
            </div>
            <a
              href={CONTACT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-[6px] p-[11px] rounded-[10px] bg-[#ff5d6c] hover:bg-[#ea4e5e] text-white text-[9px] font-extrabold text-center transition-all inline-block"
            >
              Pilih Paket 3 →
            </a>
          </article>
        </div>

        {/* Additional Notes */}
        <div className="mt-[40px] p-[20px] rounded-[15px] bg-white border border-[#dedce2] shadow-sm">
          <h4 className="text-[12px] font-bold mb-[12px] text-[#1d1c29] flex items-center gap-[6px]">
            <span className="text-[#ff5d6c]">✦</span> Catatan Penting
          </h4>
          <ul className="text-[10px] text-[#777586] space-y-[6px] font-medium">
            <li>• Menggunakan device <strong className="text-[#1d1c29]">iPhone 11 Pro</strong>.</li>
            <li>• Untuk lokasi di <strong className="text-[#1d1c29]">luar Magetan</strong>, + ongkir.</li>
            <li>• Bonus editan (<strong className="text-[#1d1c29]">opsional</strong>).</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
