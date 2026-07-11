"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Mail as MailIcon, Phone, Instagram } from "lucide-react";

interface FooterProps {
  handleScrollTo: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    id: string,
  ) => void;
}

export default function Footer({ handleScrollTo }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Logo & About */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            {/* White background logo box to make the logo pop on dark footer */}
            <div className="bg-white p-3 rounded-2xl inline-block shadow-md">
              <Image
                src="/titip-momen-logo.png"
                alt="titip.moment logo"
                width={150}
                height={45}
                className="object-contain h-10 w-auto"
              />
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-sm font-medium">
            Membantu calon pengantin mengabadikan momen pernikahan secara
            Aesthetic dan mendistribusikan kebahagiaan lewat undangan digital
            modern di Magetan, Jawa Timur.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
            Navigasi
          </h4>
          <ul className="space-y-2 text-sm font-semibold flex flex-col items-start">
            <li>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hover:text-white transition-colors cursor-pointer text-left border-none bg-transparent text-zinc-400 text-sm"
              >
                Beranda
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleScrollTo(e, "services")}
                className="hover:text-white transition-colors cursor-pointer text-left border-none bg-transparent text-zinc-400 text-sm"
              >
                Layanan
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleScrollTo(e, "portfolio")}
                className="hover:text-white transition-colors cursor-pointer text-left border-none bg-transparent text-zinc-400 text-sm"
              >
                Portfolio
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleScrollTo(e, "pricing")}
                className="hover:text-white transition-colors cursor-pointer text-left border-none bg-transparent text-zinc-400 text-sm"
              >
                Pilihan Paket
              </button>
            </li>
            <li>
              <button
                onClick={(e) => handleScrollTo(e, "faq")}
                className="hover:text-white transition-colors cursor-pointer text-left border-none bg-transparent text-zinc-400 text-sm"
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
            Kontak & Lokasi
          </h4>
          <p className="text-sm leading-relaxed mb-2 flex items-center gap-2 font-semibold">
            <MapPin className="w-4 h-4 shrink-0 text-[#D92525]" /> Magetan, Jawa
            Timur, Indonesia
          </p>
          <p className="text-sm mb-2 flex items-center gap-2 font-semibold">
            <MailIcon className="w-4 h-4 shrink-0 text-[#D92525]" />{" "}
            info@titipmoment.com
          </p>
          <p className="text-sm mb-2 flex items-center gap-2 font-semibold">
            <Phone className="w-4 h-4 shrink-0 text-[#D92525]" /> WhatsApp: +62
            857-0663-7146
          </p>
          <p className="text-sm flex items-center gap-2 font-semibold">
            <Instagram className="w-4 h-4 shrink-0 text-[#D92525]" />
            <a
              href="https://www.instagram.com/titip.moment_mu/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram: @titip.moment_mu
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium">
        <p>© {new Date().getFullYear()} titip.moment. All rights reserved.</p>
        <div className="flex gap-4 font-semibold">
          <a
            href="https://www.instagram.com/titip.moment_mu/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://linktr.ee/DYFlie"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Linktree
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Kebijakan Privasi
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Syarat & Ketentuan
          </a>
        </div>
      </div>
    </footer>
  );
}
