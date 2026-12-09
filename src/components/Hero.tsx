"use client";

import React, { useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Calendar, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Oswald } from "next/font/google";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const liveDotRef = useRef<HTMLSpanElement>(null);
  const liveBadgeRef = useRef<HTMLSpanElement>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Pulse effects for Live badge
    if (liveDotRef.current) {
      gsap.to(liveDotRef.current, {
        opacity: 0.1,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }
    if (liveBadgeRef.current) {
      gsap.to(liveBadgeRef.current, {
        scale: 1.1,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }

    // Scroll-triggered Parallax background translate
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Scroll-triggered fade out for content text
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        opacity: 0,
        y: 40,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "bottom 30%",
          scrub: true,
        },
      });
    }

    // Mount entrance animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".hero-title", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 })
      .fromTo(".hero-subtext", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
      .fromTo(".hero-meta", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
      .fromTo(".hero-ctas", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6");

  }, []);

  useEffect(() => {
    if (emblaApi) {
      const autoplay = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
      return () => clearInterval(autoplay);
    }
  }, [emblaApi]);

  const slides = [
    {
      id: 1,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785419136/PHOTO-2026-07-27-23-01-26.jpg_klwegd.jpg",
    },
    {
      id: 2,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567039/dd3edea1-5814-45c1-ac33-4898cf937547_gsa363.jpg",
    },
    {
      id: 3,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567042/45d92b55-845c-45b0-bc8a-1935c427161c_mkxiaf.jpg",
    },
    {
      id: 4,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567036/78818163-4311-4ecf-9a3b-a40a27eaf8ad_evcps3.jpg",
    },
    {
      id: 8,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567033/32cbbdf5-cc0f-4618-9796-b849486a1513_ldnxgs.jpg",
    },
    {
      id: 5,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567022/6ce01870-c761-4dda-8fdf-5e726aa4f8dc_ij8r1w.jpg",
    },
    {
      id: 6,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567027/e03d8d01-1a40-4f0f-a40d-76493d8b7225_ll0jze.jpg",
    },
    {
      id: 7,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567024/d73155c5-cd26-4878-9a03-9ac017a75d1e_vltral.jpg",
    },
    {
      id: 9,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567026/b228da1e-2aa6-42dc-880d-b8f252e89e42_gd0bys.jpg",
    },
    {
      id: 10,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567036/78818163-4311-4ecf-9a3b-a40a27eaf8ad_evcps3.jpg",
    },
    {
      id: 11,
      image:
        "https://res.cloudinary.com/gsrxqkap/image/upload/v1785567044/88d1268a-40c4-4a99-aed3-6489ab0e4f08_naws9j.jpg",
    },
  ];

  return (
    <div ref={heroContainerRef} id="home" className="relative w-full min-h-[100dvh] lg:min-h-[85vh] bg-[#ECDCDE] flex items-center">
      {/* Carousel Wrapper with Parallax */}
      <div ref={bgRef} className="absolute inset-0 overflow-hidden">
        <div className="w-full h-full" ref={emblaRef}>
          <div className="flex w-full h-full">
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="relative flex-[0_0_100%] min-w-0 w-full h-full"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/60 lg:to-transparent"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={contentRef} className="relative z-10 w-full pt-20 pb-20 md:pt-24 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className={`${oswald.className} max-w-5xl space-y-6 md:space-y-8`}>
            <h1 className="hero-title text-4xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-7xl font-bold-[1] text-white leading-tight drop-shadow-xl opacity-0">
              8<sup>th</sup> International Conference on <br />
              Processing and Characterization <br />
              of Materials <span className="text-red-600">ICPCM 2026</span>
            </h1>

            <p className="hero-subtext text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl font-light leading-relaxed opacity-0">
              Join leading global researchers and industry peers to explore the
              latest innovations, technological advancements, and sustainable
              practices in materials science.
            </p>

            <div className="hero-meta flex flex-col md:flex-row gap-6 md:gap-12 pt-6 items-start md:items-center opacity-0">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-[#AE0012]/20 p-3.5 rounded-xl backdrop-blur-md border border-[#AE0012]/50 shadow-lg">
                  <Calendar className="w-7 h-7 text-[#AE0012] brightness-150" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-gray-300 font-bold uppercase tracking-wider">Date</p>
                  <p className="text-lg sm:text-xl font-extrabold tracking-wide drop-shadow-sm">December 3rd - 5th, 2026</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-white/20 self-center"></div>

              <div className="flex items-center gap-4 text-white">
                <div className="bg-[#AE0012]/20 p-3.5 rounded-xl backdrop-blur-md border border-[#AE0012]/50 shadow-lg">
                  <MapPin className="w-7 h-7 text-[#AE0012] brightness-150" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-gray-300 font-bold uppercase tracking-wider">Location</p>
                  <p className="text-lg sm:text-xl font-extrabold tracking-wide drop-shadow-sm">NIT Rourkela</p>
                </div>
              </div>
            </div>

            <div className="hero-ctas pt-6 md:pt-9 flex flex-col sm:flex-row gap-4 opacity-0">
              <a
                href=" https://forms.gle/ZJChavbhScDNdeyD6"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center bg-[#AE0012] text-white px-6 md:px-8 py-3.5 rounded-xl font-semibold hover:bg-[#8a000e] transition-all shadow-lg hover:shadow-xl text-center border-2 border-dotted border-red-300"
              >
                <span className="">Register Now</span>
                <span
                  ref={liveBadgeRef}
                  className="absolute -top-2.5 -right-2.5 px-2.5 py-1 text-[12px] font-extrabold tracking-wider bg-white text-[#AE0012] rounded-xl flex items-center gap-1 uppercase select-none shadow-[0_2px_8px_rgba(0,0,0,0.15)] border border-red-500"
                >
                  <span ref={liveDotRef} className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                  LIVE
                </span>
              </a>
              <a
                href="https://forms.gle/Y5YHEuN5N8q1A86M6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 text-white backdrop-blur-sm px-6 md:px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-colors text-center border-2 border-dotted border-red-400"
              >
                Submit Abstract
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
