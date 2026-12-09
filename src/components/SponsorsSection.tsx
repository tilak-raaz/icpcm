"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { Croissant_One } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function SponsorsSection() {
  const sponsors = [
    { id: 1, name: "Sponsor 1", logo: "https://drive.google.com/thumbnail?id=19uG2nQFSnk4XW5MbDg9RJ3Em-GcyU7Bp&sz=s4000" },
    { id: 2, name: "Sponsor 2", logo: "https://drive.google.com/thumbnail?id=1YkkAuhEH0sgW2SGV6q7uIV7F9q4dwwkY&sz=s4000" },
    { id: 3, name: "Sponsor 3", logo: "https://drive.google.com/thumbnail?id=1JrwrDFsNaJYwN2bJK0p4kmLLQ03k8YYA&sz=s4000" },
    { id: 4, name: "Sponsor 4", logo: "https://drive.google.com/thumbnail?id=1PkEsU4ReYS9iSyHy3LkgNIcm-H-zbfar&sz=s4000" },
    { id: 5, name: "Sponsor 5", logo: "https://drive.google.com/thumbnail?id=1DIhMnBjhvc76NpRzJnYsJLN9RQkAu6_b&sz=s4000" },
    { id: 6, name: "Sponsor 6", logo: "https://drive.google.com/thumbnail?id=1L35Cjrp77AKMb0_GQt10sMt18a1NOocE&sz=s4000" },
    { id: 7, name: "Sponsor 7", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340560/Screenshot_2026-09-02_144443_pmkfef.png" },
    { id: 8, name: "Sponsor 8", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340560/Screenshot_2026-09-02_144410_npzt67.png" },
    { id: 9, name: "Sponsor 9", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144451_edfhlu.png" },
    { id: 10, name: "Sponsor 10", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144203_npzhas.png" },
    { id: 11, name: "Sponsor 11", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144501_iznzmx.png" },
    { id: 12, name: "Sponsor 12", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144456_lx9npt.png" },
    { id: 13, name: "Sponsor 13", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144235_bzttrz.png" },
    { id: 14, name: "Sponsor 14", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340559/Screenshot_2026-09-02_144227_su37du.png" },
    { id: 15, name: "Sponsor 15", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144308_d2h1um.png" },
    { id: 16, name: "Sponsor 16", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144220_dq9dj8.png" },
    { id: 17, name: "Sponsor 17", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144259_pekxg6.png" },
    { id: 18, name: "Sponsor 18", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144212_mhvuzd.png" },
    { id: 19, name: "Sponsor 19", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144420_uposfm.png" },
    { id: 20, name: "Sponsor 20", logo: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788340558/Screenshot_2026-09-02_144254_ppam1k.png" },
  ];

  const sponsorsRow1 = sponsors.slice(0, 6);
  const sponsorsRow2 = sponsors.slice(10, 20);

  return (
    <section
      id="sponsorship"
      className="pt-8 lg:pt-12 pb-8 lg:pb-12 bg-white border-t border-gray-100 overflow-hidden relative"
    >
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-20">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm">
            Partners & Collaborators
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight`}>
            Our<span className="text-[#AE0012]">Sponsors</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base">
            We are proud to have been supported by leading industry innovators
            and research organizations globally.
          </p>
        </div>

        {/* Sponsors Slider */}
        <div className="relative w-full py-4 flex flex-col gap-6 sm:gap-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {/* Row 1: Scrolls Left */}
          <Marquee speed={40} pauseOnHover={true} direction="left">
            <div className="flex py-6">
              {sponsorsRow1.map((sponsor, index) => (
                <div
                  key={`row1-${index}`}
                  className="w-[180px] sm:w-[220px] md:w-[240px] h-[90px] sm:h-[110px] mx-3 sm:mx-4 lg:mx-5 group flex items-center justify-center py-4 px-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-[#AE0012]/30 hover:shadow-[0_8px_30px_-4px_rgba(174,0,18,0.12)] transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </Marquee>

          {/* Row 2: Scrolls Right 
          <Marquee speed={40} pauseOnHover={true} direction="right">
            <div className="flex py-6">
              {sponsorsRow2.map((sponsor, index) => (
                <div
                  key={`row2-${index}`}
                  className="w-[180px] sm:w-[220px] md:w-[240px] h-[90px] sm:h-[110px] mx-3 sm:mx-4 lg:mx-5 group flex items-center justify-center py-4 px-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-[#AE0012]/30 hover:shadow-[0_8px_30px_-4px_rgba(174,0,18,0.12)] transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </Marquee>*/}
        </div>
      </div>
    </section>
  );
}