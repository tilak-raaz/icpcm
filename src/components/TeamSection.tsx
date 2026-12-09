"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Croissant_One } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function TeamSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      const scrollAmount = 292;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const coreCommittee = [
    {
      name: "Prof. K. Umamaheshwar Rao",
      role: "Chief Patron",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785566147/1587_x62rbd.jpg",
      objectPosition: "center 15%",
    },
    {
      name: "Prof. Santosh Kumar Sahoo",
      role: "Conference Chairman",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565615/WhatsApp_Image_2026-08-01_at_11.51.15_AM_2_ddoquz.jpg",
      objectPosition: "center 15%",
    },
    {
      name: "Prof. Soumitra Kumar Dinda",
      role: "Convenor",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565608/WhatsApp_Image_2026-08-01_at_11.51.15_AM_1_a6pv8q.jpg",
      objectPosition: "center 15%",
    },
    {
      name: "Prof. Arnab Sarkar",
      role: "Convenor",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565594/WhatsApp_Image_2026-08-01_at_11.51.18_AM_kqiobo.jpg",
      objectPosition: "center 15%",
    },
    {
      name: "Prof. Srijan Acharya",
      role: "Convenor",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565590/WhatsApp_Image_2026-08-01_at_11.51.18_AM_1_cndpnd.jpg",
      objectPosition: "center 15%",
    },
  ];

  const chiefAdvisors = [
    {
      name: "Prof. Atanu Bhowmick",
      role: "Chief Advisor",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785566187/Mr-Atanu-Bhowmick_w5b2oz.jpg",
      objectPosition: "center 15%",
    },
    {
      name: "Prof. Bankim Chandra Ray",
      role: "Chief Advisor",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565588/WhatsApp_Image_2026-08-01_at_11.51.19_AM_1_efd2la.jpg",
      objectPosition: "center 15%",
    },
  ];

  const organizingCommittee = [
    {
      name: "Prof. Ajit Behera",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565363/WhatsApp_Image_2026-08-01_at_11.51.13_AM_or5zvj.jpg",
    },
    {
      name: "Prof. Anindya Basu",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565510/WhatsApp_Image_2026-08-01_at_11.51.17_AM_2_r1gx2j.jpg",
    },
    {
      name: "Prof. Ankush Arun Kashiwar",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565520/WhatsApp_Image_2026-08-01_at_11.51.20_AM_1_bi64oo.jpg",
    },
    {
      name: "Prof. Anshuman Patra",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565614/WhatsApp_Image_2026-08-01_at_11.51.16_AM_2_bsk8th.jpg",
    },
    {
      name: "Prof. Archana Mallik",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565595/WhatsApp_Image_2026-08-01_at_11.51.19_AM_2_t0kqf8.jpg",
    },
    {
      name: "Prof. Debasis Chaira",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565623/WhatsApp_Image_2026-08-01_at_11.51.16_AM_1_mtwk2e.jpg",
    },
    {
      name: "Prof. Krishna Dutta",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565601/WhatsApp_Image_2026-08-01_at_11.51.20_AM_w2fsk5.jpg",
    },
    {
      name: "Prof. Kumud Kant Mehta",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565599/WhatsApp_Image_2026-08-01_at_11.51.17_AM_1_gz2o5l.jpg",
    },
    {
      name: "Prof. Natraj Yedla",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565597/WhatsApp_Image_2026-08-01_at_11.51.19_AM_urgdaj.jpg",
    },
    {
      name: "Prof. Prakash Gulabrao Ranaware",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565614/WhatsApp_Image_2026-08-01_at_11.51.16_AM_f6texf.jpg",
    },
    {
      name: "Prof. Prekshya Nath",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565594/WhatsApp_Image_2026-08-01_at_11.51.18_AM_2_mv50ue.jpg",
    },
    {
      name: "Prof. Priyanka Saini",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565615/WhatsApp_Image_2026-08-01_at_11.51.15_AM_3_b19sgg.jpg",
    },
    {
      name: "Prof. Rajesh Kumar Prusty",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565557/da72885e-0e2c-46fa-8769-6a11cc4d9c09_cbqo2a.jpg",
    },
    {
      name: "Prof. Shweta Shukla",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565597/WhatsApp_Image_2026-08-01_at_11.51.17_AM_m9fjxf.jpg",
    },
    {
      name: "Prof. Syed Nasimul Alam",
      role: "Organizer",
      image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785565615/WhatsApp_Image_2026-08-01_at_11.51.15_AM_rrmrme.jpg",
    },
  ];

  return (
    <section id="team" className="pt-6 lg:pt-8 pb-12 lg:pb-16 bg-white overflow-hidden relative">
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Main Title */}
        <div className="text-center mb-10 space-y-4">

          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Our <span className="text-[#AE0012]">Team</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-6 rounded-full opacity-80"></div>
        </div>

        {/* Conference Core Committee Section */}
        <div className="mb-14 space-y-8">
          <h3 className={`${croissantOne.className} text-2xl md:text-3xl font-extrabold text-center text-gray-800 mb-6 drop-shadow-sm`}>
            Conference Core Committee
          </h3>

          {/* Row 1: First 2 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-center max-w-2xl mx-auto">
            {coreCommittee.slice(0, 2).map((member, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-gray-50/70 rounded-3xl p-5 sm:p-6 shadow-[0_10px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(174,0,18,0.08)] transition-all duration-300 group text-center flex flex-col items-center border-2 border-red-400/30 hover:-translate-y-1.5"
              >
                <div className="w-28 h-28 md:w-32 md:h-32 mb-4 overflow-hidden rounded-full border-4 border-[#ECDCDE]/50 group-hover:border-[#AE0012] transition-colors duration-300 shadow-inner relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    style={{ objectPosition: member.objectPosition || "center" }}
                  />
                  <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/10 transition-colors duration-300 rounded-full"></div>
                </div>
                {member.role && (
                  <span className="text-[10px] font-bold text-[#AE0012] bg-[#ECDCDE]/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                    {member.role}
                  </span>
                )}
                <h4 className="text-lg font-semibold text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300">
                  {member.name}
                </h4>
              </div>
            ))}
          </div>

          {/* Row 2: Remaining 3 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-center max-w-4xl mx-auto">
            {coreCommittee.slice(2).map((member, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-gray-50/70 rounded-3xl p-5 sm:p-6 shadow-[0_10px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(174,0,18,0.08)] transition-all duration-300 group text-center flex flex-col items-center border-2 border-red-400/30 hover:-translate-y-1.5"
              >
                <div className="w-28 h-28 md:w-32 md:h-32 mb-4 overflow-hidden rounded-full border-4 border-[#ECDCDE]/50 group-hover:border-[#AE0012] transition-colors duration-300 shadow-inner relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    style={{ objectPosition: member.objectPosition || "center" }}
                  />
                  <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/10 transition-colors duration-300 rounded-full"></div>
                </div>
                {member.role && (
                  <span className="text-[10px] font-bold text-[#AE0012] bg-[#ECDCDE]/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                    {member.role}
                  </span>
                )}
                <h4 className="text-lg font-semibold text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300">
                  {member.name}
                </h4>
              </div>
            ))}
          </div>

          {/* Row 3: Chief Advisors */}
          <div className="pt-10">
            <h3 className={`${croissantOne.className} text-2xl md:text-3xl font-extrabold text-center text-gray-800 mb-6 drop-shadow-sm`}>
              Chief Advisors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-center max-w-2xl mx-auto">
              {chiefAdvisors.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-white to-gray-50/70 rounded-3xl p-5 sm:p-6 shadow-[0_10px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(174,0,18,0.08)] transition-all duration-300 group text-center flex flex-col items-center border-2 border-red-400/30 hover:-translate-y-1.5"
                >
                  <div className="w-28 h-28 md:w-32 md:h-32 mb-4 overflow-hidden rounded-full border-4 border-[#ECDCDE]/50 group-hover:border-[#AE0012] transition-colors duration-300 shadow-inner relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      style={{ objectPosition: member.objectPosition || "center" }}
                    />
                    <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/10 transition-colors duration-300 rounded-full"></div>
                  </div>
                  {member.role && (
                    <span className="text-[10px] font-bold text-[#AE0012] bg-[#ECDCDE]/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
                      {member.role}
                    </span>
                  )}
                  <h4 className="text-lg font-semibold text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300">
                    {member.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Organizing Committee Section */}
        <div>
          <h3 className={`${croissantOne.className} text-2xl md:text-3xl font-extrabold text-center text-gray-800 mb-6 drop-shadow-sm`}>
            Organizing Committee
          </h3>

          <div className="relative flex items-center group/nav">
            {/* Left Button */}
            <button
              onClick={() => handleScroll("left")}
              className="absolute -left-4 md:-left-12 z-20 w-12 h-12 rounded-full bg-white border border-gray-200/80 shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Slider Row */}
            <div
              ref={scrollContainerRef}
              className="flex gap-8 overflow-x-auto scrollbar-none py-6 w-full snap-x snap-mandatory px-4 md:px-0 scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {organizingCommittee.map((member, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-[230px] bg-gradient-to-br from-white to-gray-50/70 rounded-3xl p-5 sm:p-6 shadow-[0_10px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(174,0,18,0.08)] transition-all duration-300 group text-center flex flex-col items-center border-2 border-red-400/30 hover:-translate-y-1.5 snap-start"
                >
                  <div className="w-28 h-28 md:w-32 md:h-32 mb-4 overflow-hidden rounded-full border-4 border-[#ECDCDE]/50 group-hover:border-[#AE0012] transition-colors duration-300 shadow-inner relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      style={{ objectPosition: (member as { objectPosition?: string }).objectPosition || "center" }}
                    />
                    <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/10 transition-colors duration-300 rounded-full"></div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300">
                    {member.name}
                  </h4>
                </div>
              ))}
            </div>

            {/* Right Button */}
            <button
              onClick={() => handleScroll("right")}
              className="absolute -right-4 md:-right-12 z-20 w-12 h-12 rounded-full bg-white border border-gray-200/80 shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}