"use client";

import React, { useState, useEffect, useRef } from "react";
import { Croissant_One } from "next/font/google";
import { GraduationCap } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

const ALL_IMAGES = [
  { id: 1, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785419136/PHOTO-2026-07-27-23-01-26.jpg_klwegd.jpg" },
  { id: 2, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567687/ac4f41d1-1139-4f84-a5ff-3ae0ba2f1d73_ifsvce.jpg" },
  { id: 3, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567690/8605aa3e-baf9-4634-aec6-7f657a750cc2_myzrzi.jpg" },
  { id: 4, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567572/28a62d81-3d5b-4d75-93c3-83d738529c23_cx5qv0.jpg" },
  { id: 5, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567569/9213a739-3868-47e4-9313-6823258597be_l7ysjp.jpg" },
  { id: 6, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567684/4aab304b-fb83-4bfc-b9c1-8156611d10f0_wrdl5s.jpg" },
  { id: 7, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567686/02bc1d2c-4922-4ce2-bc6d-55cf393b93bc_rriebs.jpg" },
  { id: 8, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567685/3ff4c60f-b32c-48d8-92a6-92e3c3dc3d72_zyzlk7.jpg" },
  { id: 9, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567022/6ce01870-c761-4dda-8fdf-5e726aa4f8dc_ij8r1w.jpg" },
  { id: 10, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567022/6ce01870-c761-4dda-8fdf-5e726aa4f8dc_ij8r1w.jpg" },
  { id: 11, image: "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567039/dd3edea1-5814-45c1-ac33-4898cf937547_gsa363.jpg" },
];

export default function AboutSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Fetch the data id wise from the top before return sections
  const selectedSlideIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const aboutSlides = selectedSlideIds
    .map((id) => ALL_IMAGES.find((img) => img.id === id))
    .filter((img): img is typeof ALL_IMAGES[number] => !!img);

  useEffect(() => {
    if (aboutSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % aboutSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [aboutSlides.length]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (sectionRef.current) {
      // Left content animation (fade & slide from left)
      gsap.fromTo(
        ".about-content-left",
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Right slide show animation (fade & slide from right)
      gsap.fromTo(
        ".about-content-right",
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Bottom banner animation (fade & slide up)
      gsap.fromTo(
        ".about-banner",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-banner",
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="about" className="pt-20 lg:pt-28 pb-6 lg:pb-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden relative">
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <div className="about-content-left space-y-8 opacity-0">
            <div className="border-l-4 border-[#AE0012] pl-5 space-y-3">
              <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm">
                
              </p>
              <h2 className={`${croissantOne.className} text-3xl sm:text-4xl md:text-5xl font-bold text-[#AE0012] leading-[1.2]`}>
                About ICPCM 2026
              </h2>
            </div>

            <div className="space-y-6 text-gray-600 text-justify sm:text-lg leading-relaxed font-light">
              <p>
                The Department of Metallurgical and Materials Engineering at the
                National Institute of Technology is pleased to announce the 8th
                edition of the International Conference on Processing and
                Characterization of Materials (ICPCM 2026). This conference aims
                to serve as a premier platform for fostering scientific dialogue
                and promoting collaboration between academia and industry. Since
                its inception, ICPCM has been held annually, consistently
                achieving success in facilitating knowledge exchange, enabling
                technology transfer, enhancing academia-industry partnerships,
                and promoting collaborative research. The conference brings
                together researchers, scientists, engineers, and industry
                professionals from around the world to share recent
                advancements and innovations in materials processing and
                characterization. ICPCM 2026 will also provide a valuable
                opportunity for emerging researchers to gain insights and
                inspiration from distinguished experts, fostering the
                development of new ideas and research directions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#call-papers"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#AE0012] text-[#AE0012] font-semibold rounded-2xl hover:bg-[#AE0012] hover:text-white transition-all duration-300"
              >
                Learn More
              </a>
              <a
                href="#team"
                className="inline-flex items-center justify-center px-6 py-3 text-gray-700 font-medium hover:text-[#AE0012] transition-colors duration-300"
              >
                Meet the Committee &rarr;
              </a>
            </div>
          </div>

          {/* Right Column: Auto-sliding Picture Section */}
          <div className="about-content-right relative h-[400px] sm:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 opacity-0">
            {/* Decorative background blob */}
            <div className="absolute -inset-4 bg-[#ECDCDE]/40 rounded-[3rem] -z-10 transform -rotate-3"></div>

            {/* Slider Container */}
            <div className="relative w-full h-full">
              {aboutSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                >
                  <img
                    src={slide.image}
                    alt={`ICPCM Slide ${slide.id}`}
                    className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${index === currentSlide ? "scale-105" : "scale-100"
                      }`}
                  />
                  {/* Subtle overlay to keep contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>
              ))}
            </div>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
              {aboutSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentSlide
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white/80"
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* About the Department Banner */}
        <div className="about-banner mt-12 md:mt-16 bg-gradient-to-r from-[#AE0012] to-[#80000a] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl border border-red-800/40 opacity-0">
          <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
            }} />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-yellow-400">
                Department of Metallurgical and Materials Engineering
              </h3>
              <p className="text-sm md:text-base text-gray-100 font-light leading-relaxed">
                NIT Rourkela&rsquo;s department is a pioneer in teaching and research, housing state-of-the-art facilities for advanced metallurgy and materials characterization.
              </p>
            </div>
            <a
              href="https://www.nitrkl.ac.in/MM/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-xl transition-all duration-300 shadow-md hover:scale-105 shrink-0 self-start md:self-auto text-sm tracking-wider uppercase"
            >
              Visit Department
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
