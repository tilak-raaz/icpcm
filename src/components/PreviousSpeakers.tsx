"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Croissant_One } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

interface Speaker {
  name: string;
  affiliation: string;
  image: string;
}

const SPEAKERS: Speaker[] = [
  {
    name: "Prof. Lukas Bichler",
    affiliation: "University of British Columbia, Canada",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621971/1-Prof._Lukas_Bichler_-_University_of_British_Columbia_Canada_gxtjxd.png",
  },
  {
    name: "Prof. Rajesh Prasad",
    affiliation: "Indian Institute of Technology, Delhi, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621968/2-Prof._Rajesh_Prasad_-_Indian_Institute_of_Technology_Delhi_India_vmglox.png",
  },
  {
    name: "Prof. Jürgen Eckert",
    affiliation: "University of Leoben, Austria",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621970/3-Prof._J%C3%BCrgen_Eckert_-_University_of_Leoben_Austria_bthbpv.png",
  },
  {
    name: "Prof. Dr.-Ing. Horst Hahn",
    affiliation: "Karlsruhe Institute of Technology, Germany",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621961/4-Prof._Dr.-Ing._Horst_Hahn_-_Karlsruhe_Institute_of_Technology_Germany_mziugu.png",
  },
  {
    name: "Prof. Ramamoorthy Ramesh",
    affiliation: "Rice University, USA",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621965/5-Prof._Ramamoorthy_Ramesh_-_Rice_University_USA_qq2rwu.png",
  },
  {
    name: "Prof. Michael R. Wisnom",
    affiliation: "University of Bristol, UK",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621963/6-Prof._Michael_R_Wisnom_-_University_of_Bristol_UK_bzgo8g.png",
  },
  {
    name: "Prof. Jon Binner",
    affiliation: "University of Birmingham, UK",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621971/7-Prof._Jon_Binner_University_of_Birmingham_UK_e3pvot.png",
  },
  {
    name: "Prof. Anish Upadhyaya",
    affiliation: "Indian Institute of Technology, Kanpur, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621964/8-Prof._Anish_Upadhaya_Indian_Institute_of_Technology_Kanpur_India_nfci0s.png",
  },
  {
    name: "Dr. A. K. Singh",
    affiliation: "Former Scientist, DMRL, Hyderabad, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621967/09-_Dr._AK_Singh_Former_scientist-_Defence_Metallurgical_Research_laboratory_Hyderabad_India_tajqw9.png",
  },
  {
    name: "Prof. Suryasarathi Bose",
    affiliation: "Indian Institute of Science, Bangalore, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621969/11-Prof._Suryasarathi_Bose_-_Indian_Institute_of_Science_Bangalore_agffwj.png",
  },
  {
    name: "Dr. Radhakanto Rana",
    affiliation: "Tata Steel, Netherlands",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621972/12-Dr._Radhakanto_Rana_-_Tata_Steel_Netherlands_ela2jw.png",
  },
  {
    name: "Prof. Ashok Mandal",
    affiliation: "Indian Institute of Technology, BHU, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621955/13-Prof._Ashok_mandal_-_Indian_Institute_of_Technology_BHU_India_phjsvp.png",
  },
  {
    name: "Prof. Suhrit Mula",
    affiliation: "Indian Institute of Technology, Roorkee, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621960/14-Prof._Suhrit_Mula_-_Indian_Institute_of_Technology_Roorkee_India_t6mjx5.png",
  },
  {
    name: "Dr. Mrinal Pal",
    affiliation: "Scientist, CSIR-CGCRI, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621956/15-Mrinal_Pal_Scientist_-_CSIR_CGCRI_India_njxv9y.png",
  },
  {
    name: "Dr. Pratik Ray",
    affiliation: "Indian Institute of Technology, Ropar, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621958/16-Pratik_Ray_-_Indian_Institute_of_Technology_Ropar_India_r484et.png",
  },
  {
    name: "Prof. Nagamani Jaya",
    affiliation: "Indian Institute of Technology, Bombay, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621961/17-Prof._Nagamani_Jaya_-_Indian_Institute_of_Technology_Bombay_etwoas.png",
  },
  {
    name: "Prof. Lakshmi N. Ramasubramanian",
    affiliation: "Indian Institute of Technology, Delhi, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621953/18_Prof._Lakshmi_N._Ramasubramanian_-_Indian_Institute_of_Technology_Delhi_india_hsiqan.jpg",
  },
  {
    name: "Dr. Subrata Mukherjee",
    affiliation: "Tata Steel, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621961/19-Dr._Subrata_Mukherjee_-_Tata_Steel_India_b8betp.png",
  },
  {
    name: "Poulami Chatterjee",
    affiliation: "Airbus, India",
    image: "https://res.cloudinary.com/dxi7mifgc/image/upload/v1781621958/20-Poulami_Chatterjee_-_Airbus_India_zmnvgs.png",
  },
];

export default function PreviousSpeakers() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      const scrollAmount = 272;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="previous-speakers" className="pt-10 lg:pt-14 pb-10 lg:pb-14 bg-gradient-to-b from-gray-50 to-white overflow-hidden border-t border-gray-100 relative">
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
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#AE0012] font-semibold tracking-widest uppercase text-xs md:text-sm">
            Past Editions
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Our Previous <span className="text-[#AE0012]">Speakers</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-6 rounded-full opacity-80"></div>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center group/nav">
          {/* Left Button */}
          <button
            onClick={() => handleScroll("left")}
            className="absolute -left-4 md:-left-12 z-20 w-12 h-12 rounded-full bg-white border border-gray-200/80 shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Speakers Row */}
          <div
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto scrollbar-none py-6 w-full snap-x snap-mandatory px-4 md:px-0 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {SPEAKERS.map((speaker, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[240px] text-center snap-start group flex flex-col items-center"
              >
                {/* Round Speaker Image */}
                <div className="w-48 h-48 mb-6 overflow-hidden rounded-full border-4 border-[#ECDCDE]/50 group-hover:border-[#AE0012] transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.06)] group-hover:shadow-[0_12px_40px_rgba(174,0,18,0.2)] relative">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/5 transition-colors duration-300 rounded-full"></div>
                </div>

                {/* Speaker Info */}
                <h4 className="font-bold text-lg text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300 mb-1 leading-snug">
                  {speaker.name}
                </h4>
                <p className="text-sm text-gray-500 font-medium leading-relaxed px-2">
                  {speaker.affiliation}
                </p>
              </div>
            ))}
          </div>

          {/* Right Button */}
          <button
            onClick={() => handleScroll("right")}
            className="absolute -right-4 md:-right-12 z-20 w-12 h-12 rounded-full bg-white border border-gray-200/80 shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

      </div>
    </section>
  );
}
