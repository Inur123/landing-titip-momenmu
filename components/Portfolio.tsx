"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Portfolio() {
  const [portfolioFilter, setPortfolioFilter] = useState("all");

  const portfolioItems = [
    {
      id: 1,
      title: "Anisa & Rizky Wedding BTS",
      category: "wcc",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
      desc: "Warm tones aesthetic, captured raw on iPhone 15 Pro",
    },
    {
      id: 2,
      title: "Minimalist Elegance Digital Web",
      category: "undangan",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop",
      desc: "Clean layout, auto-scroll music, elegant RSVP system",
    },
    {
      id: 3,
      title: "Gold Foil Hang Tags Custom",
      category: "hangtags",
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=600&auto=format&fit=crop",
      desc: "Premium cardstock with textured gold details for souvenirs",
    },
    {
      id: 4,
      title: "Salsa & Daffa Intimate Wedding Reels",
      category: "wcc",
      image: "https://images.unsplash.com/photo-1519225495810-7517c247912e?q=80&w=600&auto=format&fit=crop",
      desc: "Aesthetic transitions & audio design ready for Instagram",
    },
    {
      id: 5,
      title: "Floral Watercolor Web Invitation",
      category: "undangan",
      image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=600&auto=format&fit=crop",
      desc: "Beautiful pastel vibes, Google Map integrations",
    },
    {
      id: 6,
      title: "Earthy Colors Souvenir Tags",
      category: "hangtags",
      image: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?q=80&w=600&auto=format&fit=crop",
      desc: "Eco-friendly craft paper tags with minimalist layout",
    },
  ];

  const filteredPortfolio = portfolioFilter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === portfolioFilter);

  return (
    <section id="portfolio" className="py-24 bg-white border-t border-zinc-200/60">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-widest text-[#D92525] uppercase">Galeri Karya</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight">
              Portofolio Terbaru Kami
            </h2>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Semua", value: "all" },
              { label: "Content Creator (WCC)", value: "wcc" },
              { label: "Undangan Digital", value: "undangan" },
              { label: "Hang Tags", value: "hangtags" }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setPortfolioFilter(tab.value)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all cursor-pointer border-none ${
                  portfolioFilter === tab.value
                    ? "bg-[#D92525] text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={portfolioFilter}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {filteredPortfolio.map((item) => (
                <div 
                  key={item.id} 
                  className="group relative bg-zinc-50 rounded-3xl overflow-hidden border border-zinc-200/80 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-zinc-950 shadow-sm uppercase tracking-wide border border-zinc-200">
                        {item.category === "wcc" ? "WCC" : item.category === "undangan" ? "Undangan" : "Hang Tag"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-zinc-950 mb-1">{item.title}</h4>
                    <p className="text-zinc-600 text-sm font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
