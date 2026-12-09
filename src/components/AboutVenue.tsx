"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Train, Plane, Compass, Sparkles, Navigation, ChevronLeft, ChevronRight } from "lucide-react";
import { Croissant_One } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

const VISITING_IMAGES = [
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568946/1d3c407c-0852-42a2-b65e-36704584869a_bxue7v.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568962/dc2f2b84-82d1-4efa-b86d-9693f0c23990_q1u9nj.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568943/b205549a-e850-40d6-8605-c26bbe41feac_saxrf0.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568967/bb7cc9eb-027c-4044-bc86-a9caa97a26b1_agux1l.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568954/6450cd95-0854-4653-9530-b2a2c30c6389_mxjmfv.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568950/d5b2c2fd-2ab4-4701-acfb-52223cbbec9a_wa8mfu.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568952/409b147f-796a-4eee-8743-62ea6b4ab2dd_j18kam.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568972/777d8de3-ad3c-4d85-b6be-546a7d172f00_h5u1px.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568941/48683e72-2dec-4c24-958f-4daf57f35d95_exfqw9.jpg",
  "https://res.cloudinary.com/gsrxqkap/image/upload/v1785568976/823c8be3-9ade-4bd7-b2a8-29655b12173d_yhv5vo.jpg",
];

export default function AboutVenue() {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % VISITING_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevImage = () => {
    setCurrentImgIndex((prev) => (prev - 1 + VISITING_IMAGES.length) % VISITING_IMAGES.length);
  };

  const handleNextImage = () => {
    setCurrentImgIndex((prev) => (prev + 1) % VISITING_IMAGES.length);
  };

  const attractions = [
    {
      name: "Hanuman Vatika",
      description: "A beautiful garden housing one of the tallest statues of Lord Hanuman in Asia, standing at 75 feet.",
    },
    {
      name: "Trishakti Dham",
      description: "A serene and spiritually active temple complex, showcasing modern religious architecture.",
    },
    {
      name: "Birsa Munda Hockey Stadium",
      description: "Recognized as the world's largest seated hockey arena, a state-of-the-art sports landmark.",
    },
    {
      name: "Ved Vyas",
      description: "The holy confluence of the Sankha and Koel rivers, historically associated with Sage Vyasa writing the epic Mahabharata.",
    },
    {
      name: "Ring Road Scenic Drive",
      description: "A picturesque scenic drive highlighting Rourkela's lush green valleys, hills, and steel city views.",
    },
  ];

  const travelOptions = [
    {
      type: "By Rail (Rourkela Station - ROU)",
      distance: "Approx. 7 km from campus",
      description: "Rourkela is a major railway hub on the Howrah-Mumbai line. Cabs and auto-rickshaws are readily available at the station exit 24/7.",
      icon: Train,
    },
    {
      type: "By Air (Jharsuguda Airport - JRG)",
      distance: "Approx. 130 km away",
      description: "Jharsuguda (Veer Surendra Sai Airport) has regular flights connecting major Indian cities. Excellent highway connectivity (cab/bus) to Rourkela takes about 2.5 hours.",
      icon: Plane,
    },
    {
      type: "By Air (Ranchi Airport - IXR)",
      distance: "Approx. 170 km away",
      description: "Birsa Munda Airport in Ranchi offers extensive flight connectivity. You can take a direct train or hire a cab to travel to Rourkela via NH143.",
      icon: Plane,
    },
  ];

  return (
    <section id="venue" className="pt-8 lg:pt-12 pb-8 lg:pb-12 bg-gradient-to-b from-white to-gray-50 overflow-hidden relative border-t border-gray-100">
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="text-center mb-10 space-y-4">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2">
            <Compass size={16} className="animate-spin-slow" />
            Discover Rourkela & Venue
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            About the <span className="text-[#AE0012]">Venue</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-6 rounded-full opacity-80"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Department Map - spans 8 columns on md, 12 on mobile */}
          <div className="md:col-span-8 bg-white rounded-3xl border border-gray-200/80 shadow-md p-5 flex flex-col justify-between overflow-hidden group hover:border-[#AE0012]/30 hover:shadow-xl transition-all duration-300 min-h-[420px]">
            <div className="mb-4">
              <h3 className={`${croissantOne.className} text-lg md:text-xl font-bold text-gray-800 flex items-center gap-2 border-b pb-2 border-gray-100`}>
                <Navigation size={18} className="text-[#AE0012]" />
                Metallurgical & Materials Engineering Location
              </h3>
              <p className="text-xs text-gray-500 font-light mt-1">
                Department of Metallurgical and Materials Engineering, NIT Rourkela Campus
              </p>
            </div>
            <div className="relative flex-grow rounded-2xl overflow-hidden border border-gray-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] min-h-[300px]">
              <iframe
                title="NIT Rourkela Metallurgy Department Location Map"
                className="absolute inset-0 w-full h-full border-0"
                src="https://maps.google.com/maps?q=Department%20of%20Metallurgical%20and%20Materials%20Engineering%2C%20NIT%20Rourkela&t=&z=16&ie=UTF8&iwloc=&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Card 2: Interactive Visiting Gallery - spans 4 columns on md, 12 on mobile */}
          <div className="md:col-span-4 bg-white rounded-3xl border border-gray-200/80 shadow-md p-5 flex flex-col justify-between overflow-hidden group hover:border-[#AE0012]/30 hover:shadow-xl transition-all duration-300 min-h-[420px]">
            <div className="mb-3">
              <h3 className={`${croissantOne.className} text-lg md:text-xl font-bold text-gray-800 flex items-center gap-2 border-b pb-2 border-gray-100`}>
                <Sparkles size={18} className="text-[#AE0012]" />
                Visiting Gallery
              </h3>
              <p className="text-xs text-gray-500 font-light mt-1">
                Explore campus locations and scenic spots in Rourkela
              </p>
            </div>
            
            <div className="relative flex-grow rounded-2xl overflow-hidden shadow-sm group/gallery min-h-[260px] bg-gray-50">
              {VISITING_IMAGES.map((img, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-750 ease-in-out ${
                    idx === currentImgIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`Visiting spot ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              
              {/* Navigation controls */}
              <button
                onClick={handlePrevImage}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-1.5 rounded-full hover:scale-105 transition-all shadow cursor-pointer opacity-0 group-hover/gallery:opacity-100"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-1.5 rounded-full hover:scale-105 transition-all shadow cursor-pointer opacity-0 group-hover/gallery:opacity-100"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            
            {/* Gallery Progress Indicators */}
            <div className="flex justify-center gap-1.5 mt-3">
              {VISITING_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImgIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentImgIndex ? "w-4 bg-[#AE0012]" : "w-1.5 bg-gray-200 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Card 3: How to Reach - spans 8 columns on md, 12 on mobile */}
          <div className="md:col-span-8 bg-white rounded-3xl border border-gray-200/80 shadow-md p-5 flex flex-col justify-between hover:border-[#AE0012]/30 hover:shadow-xl transition-all duration-300">
            <div>
              <h3 className={`${croissantOne.className} text-lg md:text-xl font-bold text-gray-800 flex items-center gap-2 border-b pb-2 border-gray-100`}>
                <Navigation size={18} className="text-[#AE0012]" />
                How to Reach NIT Rourkela
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {travelOptions.map((opt, idx) => {
                  const Icon = opt.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all duration-300 group/travel"
                    >
                      <div className="space-y-2">
                        <div className="bg-[#AE0012]/10 p-2.5 rounded-xl text-[#AE0012] w-fit group-hover/travel:bg-[#AE0012] group-hover/travel:text-white transition-colors duration-300">
                          <Icon size={18} />
                        </div>
                        <h4 className="font-bold text-gray-900 text-xs sm:text-sm">{opt.type}</h4>
                        <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                          {opt.description}
                        </p>
                      </div>
                      <span className="text-[9px] font-extrabold text-[#AE0012] bg-[#ECDCDE]/40 px-2 py-0.5 rounded-full uppercase tracking-wide w-fit mt-3">
                        {opt.distance}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 4: Local Attractions & Local Commute - spans 4 columns on md, 12 on mobile */}
          <div className="md:col-span-4 bg-white rounded-3xl border border-gray-200/80 shadow-md p-5 flex flex-col justify-between hover:border-[#AE0012]/30 hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <h3 className={`${croissantOne.className} text-lg md:text-xl font-bold text-gray-800 flex items-center gap-2 border-b pb-2 border-gray-100`}>
                <Compass size={18} className="text-[#AE0012]" />
                Local Attractions & Commute
              </h3>
              
              {/* Scrollable attractions container */}
              <div className="max-h-[160px] overflow-y-auto space-y-2.5 pr-1 scrollbar-thin">
                {attractions.map((attr, idx) => (
                  <div key={idx} className="border-l-2 border-[#AE0012]/30 pl-2 py-0.5 hover:border-[#AE0012] transition-colors">
                    <h4 className="font-bold text-gray-800 text-xs flex items-center gap-1">
                      <MapPin size={10} className="text-[#AE0012]" />
                      {attr.name}
                    </h4>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-light mt-0.5">
                      {attr.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Commute Summary Inner Card */}
            <div className="bg-gradient-to-r from-[#AE0012] to-[#80000a] text-white p-4 rounded-2xl mt-4 shadow-sm border border-red-800/40 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
                   style={{
                     backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
                     backgroundSize: "12px 12px",
                   }} />
              <div className="relative z-10 space-y-1">
                <h4 className="font-bold text-xs text-yellow-400">Local Commute Options</h4>
                <p className="text-[10px] text-gray-100 font-light leading-relaxed">
                  Prepaid taxis, app-based cabs, and autos are 24/7 available outside Rourkela Station (ROU) to Sector-1 NIT Campus.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
