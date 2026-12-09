"use client";

import React from "react";
import Image from "next/image";
import { Croissant_One } from "next/font/google";
import { BookOpen } from "lucide-react";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function PublicationsSection() {
  const publications = [
    {
      title: "Materials Science and Technology Journal",
      publisher: "SCI-Indexed, Sage Journals",
      image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788403189/JMSt_Image_spb8oy.png",
      alt: "Materials Science and Technology Journal",
    },
    {
      title: "Conference Proceedings",
      publisher: "Springer",
      image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788403189/proceeding_sf2sjf.png",
      alt: "Proceedings of the 8th International Conference on Processing and Characterization of Materials - Springer",
    },
    
  ];

  return (
    <section
      id="publications"
      className="pt-10 lg:pt-14 pb-12 lg:pb-16 bg-gradient-to-b from-[#FFF9F9] via-[#FAF2F3] to-[#FFF9F9] overflow-hidden relative border-y border-[#AE0012]/10 scroll-mt-16"
    >
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Title */}
        <div className="text-center mb-8 space-y-3">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-xs sm:text-sm flex items-center justify-center gap-2">
            <BookOpen size={16} />
            Publications
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Conference <span className="text-[#AE0012]">Publications</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-4 rounded-full opacity-80"></div>
        </div>

        {/* Highlighted Notice / Write-up Box */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="bg-white/95 backdrop-blur-sm border border-[#AE0012]/20 rounded-2xl p-5 sm:p-7 shadow-[0_8px_25px_rgba(174,0,18,0.06)] text-center">
            <p className="text-gray-800 font-medium text-base sm:text-lg leading-relaxed">
              Selected Manuscripts, based on their quality as determined by the conference technical committee, will be published in <span className="font-bold text-[#AE0012]">Conference proceedings (Springer)</span> and <span className="font-bold text-[#AE0012]">Materials Science and Technology Journal (SCI-indexed, Sage Journals)</span> subject to acceptance after peer reviewing
            </p>
          </div>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 max-w-2xl mx-auto justify-items-center items-center">
          {publications.map((pub, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group w-full max-w-[270px] sm:max-w-[290px]"
            >
              <div className="w-full bg-white rounded-2xl p-3 sm:p-4 shadow-[0_10px_30px_rgba(174,0,18,0.08)] border-2 border-[#AE0012]/15 hover:border-[#AE0012] transition-all duration-300 hover:shadow-[0_18px_40px_rgba(174,0,18,0.18)] hover:-translate-y-1.5 flex flex-col items-center">
                <div className="w-full aspect-[3/4] max-h-[350px] sm:max-h-[370px] rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center relative">
                  <Image
                    src={pub.image}
                    alt={pub.alt}
                    fill
                    sizes="(max-width: 640px) 270px, 290px"
                    className="object-contain rounded-lg group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                  />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-[#AE0012] transition-colors">
                    {pub.title}
                  </h3>
                  <span className="inline-block mt-1 text-xs font-semibold text-[#AE0012] bg-[#ECDCDE]/40 px-3 py-1 rounded-full">
                    {pub.publisher}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}