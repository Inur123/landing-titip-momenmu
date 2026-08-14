"use client";

import React from "react";
import Image from "next/image";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-[70px] md:py-[104px] bg-[#10101a] text-white">
      <div className="w-[min(1180px,calc(100%-48px))] max-md:w-[min(100%-30px,1180px)] max-[1050px]:w-[min(100%-42px,900px)] mx-auto">
        <div className="flex justify-between items-end gap-[20px] mb-[35px] max-sm:flex-col max-sm:items-start">
          <div>
            <span className="font-mono text-[10px] font-medium tracking-[1.1px] uppercase text-[#ffc6a4]">
              02 — Karya pilihan
            </span>
            <h2 className="mt-[10px] mb-0 font-serif font-extrabold text-[clamp(34px,4vw,53px)] leading-none tracking-[-2px]">
              Our favourite<br />love stories.
            </h2>
          </div>
          <a href="https://www.instagram.com/titip.moment_mu/" target="_blank" rel="noopener noreferrer" className="pb-[5px] border-b border-white/70 text-[10px] font-bold tracking-wider hover:text-[#ff5d6c] transition-colors">
            LIHAT SEMUA KARYA ↗
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.12fr_0.88fr_0.88fr] gap-[14px]">
          {/* Project 1 */}
          <figure className="min-h-[290px] sm:min-h-[380px] lg:min-h-[664px] overflow-hidden relative rounded-[14px] bg-[#333] group lg:row-span-2 sm:col-span-2 lg:col-span-1">
            <Image
              src="/images/wedding-ceremony.jpg"
              alt="Pernikahan Anisa dan Rizky"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              className="object-cover brightness-[0.72] group-hover:scale-[1.04] transition-transform duration-500"
            />
            <figcaption className="absolute inset-x-[18px] bottom-[17px] z-10">
              <label className="inline-block mb-[8px] px-[6px] py-[4px] rounded-[3px] bg-white text-[#10101a] font-mono text-[7px] font-medium uppercase">
                WEDDING CONTENT
              </label>
              <h3 className="m-0 text-[14px] font-bold text-white">Anisa &amp; Rizky — BTS</h3>
              <p className="mt-[4px] mb-0 text-[#ddd] text-[9px]">Soft light, big emotions, one beautiful day.</p>
            </figcaption>
          </figure>

          {/* Project 2 */}
          <figure className="min-h-[230px] lg:min-h-[325px] overflow-hidden relative rounded-[14px] bg-[#333] group">
            <Image
              src="/images/wedding-venue.jpg"
              alt="Undangan pernikahan"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
              className="object-cover brightness-[0.72] group-hover:scale-[1.04] transition-transform duration-500"
            />
            <figcaption className="absolute inset-x-[18px] bottom-[17px] z-10">
              <label className="inline-block mb-[8px] px-[6px] py-[4px] rounded-[3px] bg-white text-[#10101a] font-mono text-[7px] font-medium uppercase">
                DIGITAL WEB
              </label>
              <h3 className="m-0 text-[14px] font-bold text-white">The Elegance of Nara</h3>
              <p className="mt-[4px] mb-0 text-[#ddd] text-[9px]">Modern web invitation.</p>
            </figcaption>
          </figure>

          {/* Project 3 */}
          <figure className="min-h-[230px] lg:min-h-[325px] overflow-hidden relative rounded-[14px] bg-[#333] group">
            <Image
              src="/images/wedding-rings.jpg"
              alt="Detail cincin"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
              className="object-cover brightness-[0.72] group-hover:scale-[1.04] transition-transform duration-500"
            />
            <figcaption className="absolute inset-x-[18px] bottom-[17px] z-10">
              <label className="inline-block mb-[8px] px-[6px] py-[4px] rounded-[3px] bg-white text-[#10101a] font-mono text-[7px] font-medium uppercase">
                HANG TAGS
              </label>
              <h3 className="m-0 text-[14px] font-bold text-white">Golden Details</h3>
              <p className="mt-[4px] mb-0 text-[#ddd] text-[9px]">For the little keepsakes.</p>
            </figcaption>
          </figure>

          {/* Project 4 */}
          <figure className="min-h-[230px] lg:min-h-[325px] overflow-hidden relative rounded-[14px] bg-[#333] group sm:col-span-2 lg:col-span-2">
            <Image
              src="/images/garden-wedding.jpg"
              alt="Pernikahan di taman"
              fill
              sizes="(max-width: 640px) 100vw, 60vw"
              className="object-cover brightness-[0.72] group-hover:scale-[1.04] transition-transform duration-500"
            />
            <figcaption className="absolute inset-x-[18px] bottom-[17px] z-10">
              <label className="inline-block mb-[8px] px-[6px] py-[4px] rounded-[3px] bg-white text-[#10101a] font-mono text-[7px] font-medium uppercase">
                WEDDING CONTENT
              </label>
              <h3 className="m-0 text-[14px] font-bold text-white">Intimate Garden Vows</h3>
              <p className="mt-[4px] mb-0 text-[#ddd] text-[9px]">Unfiltered joy, carefully captured.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
