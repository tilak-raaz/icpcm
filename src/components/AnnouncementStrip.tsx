"use client";

import React from "react";
import Marquee from "react-fast-marquee";

export default function AnnouncementStrip() {
  return (
    <div className="w-full bg-[#AE0012] text-white py-2  shadow-md overflow-hidden select-none z-20 relative">
      <Marquee speed={100} gradient={false}>
        <span className="mx-7 text-sm md:text-base font-bold tracking-widest uppercase flex items-center gap-1">
          8<sup className="lowercase">th</sup> International Conference on Processing and Characterization of Materials ICPCM-2026
        </span>
        <span className="mx-7 text-sm md:text-base font-bold tracking-widest uppercase text-red-300">★</span>
        <span className="mx-5 text-sm md:text-base font-extrabold tracking-widest uppercase flex items-center gap-1">
          NIT ROURKELA &nbsp; 8<sup className="lowercase">th</sup> &nbsp; International Conference on Processing and Characterization of Materials ICPCM-2026
        </span>
        <span className="mx-7 text-sm md:text-base font-bold tracking-widest uppercase text-red-200">★</span>
      </Marquee>
    </div>
  );
}
