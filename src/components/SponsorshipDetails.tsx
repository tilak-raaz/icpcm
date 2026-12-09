"use client";

import React, { useEffect, useRef } from "react";
import { Mail, Users, Sparkles, Pin } from "lucide-react";
import { Playfair_Display, Croissant_One } from "next/font/google";
import gsap from "gsap";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400", "700"],
});

interface SponsorshipTier {
  name: string;
  price: string;
  delegates: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
  priceColor: string;
  badgeBg: string;
  badgeText: string;
  starColor: string;
  starCount: number;
}

const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    name: "Platinum",
    price: "₹ 2,50,000",
    delegates: "6 delegates",
    bgGradient: "from-slate-200 via-slate-100 to-slate-300",
    borderColor: "border-[#A1A1AA]",
    textColor: "text-slate-900",
    priceColor: "text-[#AE0012]",
    badgeBg: "bg-slate-900/10 border-slate-900/15",
    badgeText: "text-slate-800",
    starColor: "text-slate-600",
    starCount: 3,
  },
  {
    name: "Sapphire",
    price: "₹ 2,00,000",
    delegates: "5 delegates",
    bgGradient: "from-blue-900 via-blue-750 to-indigo-900",
    borderColor: "border-[#60A5FA]",
    textColor: "text-white",
    priceColor: "text-[#FCD34D]",
    badgeBg: "bg-black/35 border-white/10",
    badgeText: "text-white/95",
    starColor: "text-[#60A5FA]",
    starCount: 2,
  },
  {
    name: "Diamond",
    price: "₹ 1,50,000",
    delegates: "4 delegates",
    bgGradient: "from-cyan-900 via-cyan-750 to-[#0E7490]",
    borderColor: "border-[#22D3EE]",
    textColor: "text-white",
    priceColor: "text-[#FCD34D]",
    badgeBg: "bg-black/35 border-white/10",
    badgeText: "text-white/95",
    starColor: "text-[#22D3EE]",
    starCount: 2,
  },
  {
    name: "Gold",
    price: "₹ 1,25,000",
    delegates: "3 delegates",
    bgGradient: "from-amber-700 via-amber-600 to-yellow-800",
    borderColor: "border-[#FCD34D]",
    textColor: "text-white",
    priceColor: "text-[#FEF3C7]",
    badgeBg: "bg-black/35 border-white/10",
    badgeText: "text-white/95",
    starColor: "text-[#FCD34D]",
    starCount: 1,
  },
  {
    name: "Silver",
    price: "₹ 1,00,000",
    delegates: "2 delegates",
    bgGradient: "from-gray-300 via-gray-200 to-gray-400",
    borderColor: "border-gray-400",
    textColor: "text-gray-900",
    priceColor: "text-[#AE0012]",
    badgeBg: "bg-gray-900/10 border-gray-950/10",
    badgeText: "text-gray-800",
    starColor: "text-gray-500",
    starCount: 1,
  },
  {
    name: "Bronze",
    price: "₹ 50,000",
    delegates: "1 delegate",
    bgGradient: "from-orange-850 via-[#C2410C] to-[#7C2D12]",
    borderColor: "border-[#F97316]",
    textColor: "text-white",
    priceColor: "text-[#FEF3C7]",
    badgeBg: "bg-black/35 border-white/10",
    badgeText: "text-white/95",
    starColor: "text-[#F97316]",
    starCount: 1,
  },
];

export default function SponsorshipDetails() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleInquiry = (tierName: string) => {
    const subject = encodeURIComponent(`Sponsorship Inquiry: ${tierName} Tier - ICPCM 2026`);
    const body = encodeURIComponent(
      `Dear ICPCM Organizing Committee,\n\nWe are interested in exploring the "${tierName}" sponsorship package (or custom sponsorship options) for the upcoming 8th International Conference on Processing and Characterization of Materials (ICPCM 2026).\n\nPlease share the detailed sponsorship form and payment details.\n\nBest regards,\n[Your Name]\n[Your Organization]\n[Your Contact Number]`
    );
    window.location.assign(`mailto:icpcm2026@nitrkl.ac.in?subject=${subject}&body=${body}`);
  };

  useEffect(() => {
    // Initial entry animation (fade & slide up, explicitly forcing rotate to 0)
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 50, rotate: 20 },
      {
        opacity: 1,
        y: 0,
        rotate: -0.2,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
      }
    );

    // Staggered floating animation to make cards feel alive
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.to(card, {
        y: "+=8",
        duration: 2.2 + index * 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.1,
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sponsorship-details"
      className="pt-16 lg:pt-20 pb-16 lg:pb-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden relative border-t border-gray-100"
    >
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
        <div className="text-center mb-6 space-y-4">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm">
            Partner Opportunities
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Sponsorship <span className="text-[#AE0012]">Packages</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-5 rounded-full opacity-80"></div>
          <p className={`${playfairDisplay.className} text-gray-600 max-w-4xl mx-auto text-lg sm:text-xl italic leading-relaxed pt-4 px-4`}>
            &ldquo;Establish your brand as an industry leader in materials engineering. Select from our premium packages or contact us to tailor a custom plan that fits your corporate marketing goals.&rdquo;
          </p>
        </div>

        {/* Sponsorship Capsules - 4 in a row, centered wrap */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-10 lg:gap-12 relative z-20 px-4 pt-2 pb-6">
          {SPONSORSHIP_TIERS.map((tier, index) => (
            <div
              key={tier.name}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              onClick={() => handleInquiry(tier.name)}
              className="w-full sm:w-[280px] md:w-[250px] lg:w-[230px] xl:w-[260px] flex-shrink-0 flex items-center justify-center cursor-pointer group relative"
            >
              {/* Red thumbtack pin for the first 3 title sponsors */}
              {index < 3 && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-30 pointer-events-none drop-shadow-[0_4px_5px_rgba(0,0,0,0.35)] rotate-[25deg]">
                  <Pin
                    size={32}
                    className="text-red-600 fill-red-500 drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
                  />
                </div>
              )}

              {/* Premium Straight Pill Capsule */}
              <div
                className={`w-full bg-gradient-to-br ${tier.bgGradient} px-6 py-6 rounded-[2.25rem] shadow-[0_12px_30px_rgba(0,0,0,0.15)] group-hover:shadow-[0_22px_45px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:scale-105 border-[3px] border-double relative overflow-hidden select-none`}
                style={{
                  borderColor: tier.borderColor,
                }}
              >
                {/* Micro Atomic Lattice Pattern texture overlay inside card */}
                <div
                  className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
                    backgroundSize: "12px 12px",
                  }}
                />

                {/* Glare Shine Highlight Effect */}
                <div className="absolute inset-0 w-[150%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-20 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Small metallic glitter star details */}
                <div className={`flex gap-0.5 mb-1.5 ${tier.starColor} group-hover:scale-110 transition-transform duration-300`}>
                  {Array.from({ length: tier.starCount }).map((_, i) => (
                    <Sparkles key={i} size={13} className="animate-pulse fill-current" />
                  ))}
                </div>

                {/* Tier Name */}
                <span className={`font-black text-xl uppercase tracking-widest drop-shadow-sm ${tier.textColor}`}>
                  {tier.name}
                </span>

                {/* Price Label */}
                <span className={`font-extrabold text-2xl tracking-tight mt-1 drop-shadow-sm ${tier.priceColor}`}>
                  {tier.price}
                </span>

                {/* Delegates Badge inside the Pill */}
                <span className={`text-[10px] font-bold tracking-wider uppercase mt-2.5 px-3 py-1.5 rounded-full border flex items-center gap-1.5 shadow-[inset_0_1px_4px_rgba(0,0,0,0.05)] ${tier.badgeBg} ${tier.badgeText}`}>
                  <Users size={11} className="inline opacity-80" />
                  {tier.delegates}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Sponsorship Inquiry Note */}

      </div>
    </section>
  );
}
