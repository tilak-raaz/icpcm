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

const INVITED_SPEAKERS: Speaker[] = [
  {
    name: "Prof. Bikramjit Basu (Chief Guest)",
    affiliation: "Director, CSIR-CGCRI",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338093/Bikramjit_Basu_Director_CSIR-CGCRI_e6nycv.png",
  },
  {
    name: "Prof. B. S .Murthy",
    affiliation: "Director, IIT Hyderabad",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338094/Bs_MUrthy_Director_IIT_Hyderabad_mjqf0b.png",
  },
  {
    name: "Prof. Gour Gopal Roy",
    affiliation: "Professor, IIT Kharagpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338096/Gour_Gopal_Roy_lyo4qh.png",
  },
  {
    name: "Prof. Indradev Samajdar",
    affiliation: "Prof. TRR Mohan Chair Professor, IIT Bombay",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338096/Indradev_samajdar_qurpcm.png",
  },
  {
    name: "Prof. Lukas Bichler",
    affiliation: "Professor, University of British Columbia, Canada",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338097/Lucas_Bichler_jqluok.png",
  },
  {
    name: "Dr. T.P.D Rajan",
    affiliation: "Chief Scientist & Head, CMMD, CSIR-NIIST",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338093/TPD_Rajan_gqhyms.png",
  },
  {
    name: "Dr. Asim Mukherjee",
    affiliation: "Professor, IIT(ISM) Dhanbad",
    image: "https://drive.google.com/thumbnail?id=1bG4z2taCbIvPG9vBjmQxRatoeRThYEfC&sz=s4000",
  },
  {
    name: "Prof. Somnath Basu",
    affiliation: "Professor, IIT Bombay",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788404189/0f245a5e-d040-4c9c-ac56-af0c30505869_pahhhy.jpg",
  },
  {
    name: "Dr. Himadri Roy",
    affiliation: "Senior Principal Scientist, CSIR-CMERI",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788404799/citations_pqkqbu.jpg",
  },
  {
    name: "Prof. Tapas Kr. Bandyopadhyay",
    affiliation: "Professor, IIT Kharagpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338140/Tapas_Kumar_Bandopadhyay_nfpnos.png",
  },
  {
    name: "Prof. Arghya Mazumder",
    affiliation: "Prof. Kazi Najrul University",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338101/Prof._Arghya_Mazumder_Prof._Kazi_Najrul_University_xshtza.png",
  },
  {
    name: "Prof. Kallol Mandal",
    affiliation: "Professor, IIT Kanpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338096/Kallol_Mondal_ohffpa.png",
  },
{
    name: "Prof. Debdulal Das",
    affiliation: "Professor, IIEST Shibpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338094/Debdulal_Das_csf9dr.png",
  },
{
    name: "Dr. Habil. Xufei Fang",
    affiliation: "Group leader, KIT Germany",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338093/Dr._Habil._Xufei_Fang_Group_leader_KIT_Germany_agtlte.png",
  },
  {
    name: "Dr. Radhakanta Rana",
    affiliation: "Principal Researcher, Tata Steel, Netherlands",
    image: "https://drive.google.com/thumbnail?id=12JnZJOkdKMVv75wxS19LGp8i0174WFIK&sz=s4000",
  },
  {
    name: "Dr. Mrinal Pal",
    affiliation: "Scientist-G, CSIR-CGCRI",
    image: "https://drive.google.com/thumbnail?id=1GKQrtqj575XRKY490Y7-raMjBoF1WaZt&sz=s4000",
  },
  {
    name: "Dr. Jayanta Mukhopadhyay",
    affiliation: "Principal Scientist, CSIR-CGCRI",
    image: "https://drive.google.com/thumbnail?id=1_WsfXUt6ve09m44xOUqaM4YLa19oF_99&sz=s4000",
  },
  {
    name: "Dr. Sourav Kundu",
    affiliation: "CSO, Tata Steel, India",
    image: "https://drive.google.com/thumbnail?id=1g_-MNZKoUNFijWFmFQx5qriAU9u_W50u&sz=s4000",
  },
  {
    name: "Prof. Michael Auinger",
    affiliation: "Professor, NTNU, Norway",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338102/Prof._Michael_Auinger_University_of_Warwick_UK_dfzsrf.png",
  },
  {
    name: "Prof. Prakash Srirangam",
    affiliation: "Associate Professor, University of Warwick, UK",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338097/Prakash_Srirangam_University_of_Warwick_nxzell.png",
  },
  {
    name: "Prof. Kallol Mandal",
    affiliation: "Professor, IIT Kanpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338096/Kallol_Mondal_ohffpa.png",
  },
  {
    name: "Prof. Debdulal Das",
    affiliation: "Professor, IIEST Shibpur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338094/Debdulal_Das_csf9dr.png",
  },
  {
    name: "Dr. Kaustav Barat",
    affiliation: "Principal Scientist, CSIR-NAL",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338091/Dr._Kaustav_Barat_Principal_Scientist_CSIR-NAL_dh2urk.jpg",
  }, 
  {
    name: "Prof. Ali Asgerian",
    affiliation: "Assistant Professor, University of Toronto, Canada",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338099/Prof._Ali_Asgerian_Assistant_Professor_University_of_Toronto_Canada_uczcsq.png",
  },
  {
    name: "Prof. Sushovan Basak",
    affiliation: "Associate Professor, CGU, BBSR",
    image: "https://drive.google.com/thumbnail?id=1HuC4ju6pvkmyfnYz5Dkl5BxZVXENjQam&sz=s4000",
  },
  {
    name: "Prof. Anish Karmakar",
    affiliation: "Associate Professor, IIT Roorkee",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338098/Prof._Anish_Karmakar_Associate_Professor_IIT_Roorkee_grvxof.png",
  },
  {
    name: "Prof. Sudipta Patra",
    affiliation: "Assistant Professor, IIT BHU",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338101/Sudipta_Patra_pacy0x.png",
  },
  {
    name: "Prof. Arup Mondal",
    affiliation: "Associate Professor, NIT Durgapur",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338103/Prof._Arup_Mondal_Associate_Professor_NIT_Durgapur_ddpngn.png",
  },
  {
    name: "Dr. Mainak Sen",
    affiliation: "Lead Scientist- Analytical Division. Vedanta Aluminium",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338092/Dr._Mainak_Sen_Lead_Scientist-_Analytical_Division._Vedanta_Aluminium_myr4i1.png",
  },

  {
    name: "Anirban Giri",
    affiliation: "Head QA & QC, Vedanta Aluminium Metal Ltd., Jharsuguda",
    image: "https://drive.google.com/thumbnail?id=1RjI38_JdYPKZqBkQbNdGt_k6MRxPkoWL&sz=s4000",
  },
  {
    name: "Dr. K. U. Yazar",
    affiliation: "Assistant Professor, VIT, Vellore",
    image: "https://drive.google.com/thumbnail?id=1mCI8C63oo-LD_rKHqusefmg0gWcB_hcq&sz=s4000",
  },
{
    name: "Dr. Santanu Mandal",
    affiliation: "Assistant Professor, IIT, BBSR",
    image: "https://drive.google.com/thumbnail?id=1BPixiK8KobjbS53vOmii7mmofxCIGN_s&sz=s4000",
  },
  {
    name: "Dr. Parijat Pallab Jana",
    affiliation: "Scientist-D, CSIR-NIIST",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338094/Dr._Parijat_Pallab_Jana_Scientist-D_CSIR-NIIST_ctfh0u.png",
  },
  {
    name: "Dr. Barnasree Chanda",
    affiliation: "Scientist, CSIR-CGCRI",
    image: "https://drive.google.com/thumbnail?id=1De0NUKGAHLa0uFREkTAEihlBfRxs38rm&sz=s4000",
  },
  {
    name: "Dr. Arka Ghosh",
    affiliation: "Assistant Professor, CGU, BBSR",
    image: "https://drive.google.com/thumbnail?id=1EFjGTcMk_FcPBfTOP1grpv71giYIxLzV&sz=s4000",
  },
  {
    name: "Dr. Amlan Kar",
    affiliation: "Research Scientist III/Lecturer, Southy Dakota School of Mines & Technology, USA",
    image: "https://res.cloudinary.com/dlrhikaak/image/upload/v1788338091/Dr._Amlan_Kar_Research_Scientist_III_Lecturer_South_Dakota_School_of_Mines_Technology_USA_qov9ck.jpg",
  },
  
  
  
  
  
  
];

export default function InvitedSpeakers() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      const scrollAmount = 280;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="speakers" className="pt-12 lg:pt-16 pb-12 lg:pb-16 bg-white overflow-hidden border-t border-gray-100 relative">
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
        <div className="text-center mb-14 space-y-3">
          <p className="text-[#AE0012] font-semibold tracking-widest uppercase text-xs md:text-sm">
            Distinguished Guests
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Invited <span className="text-[#AE0012]">Speakers</span>
          </h2>
          <div className="w-20 h-1 bg-[#AE0012] mx-auto mt-4 rounded-full opacity-80"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base pt-2">
            Eminent scientists, professors, and industry leaders participating in ICPCM 2026.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center group/nav">
          {/* Left Button */}
          <button
            onClick={() => handleScroll("left")}
            className="absolute -left-4 md:-left-6 lg:-left-8 z-30 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/95 backdrop-blur-sm border border-gray-200 shadow-md hover:shadow-xl flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Speakers Row */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-none py-4 w-full snap-x snap-mandatory px-4 md:px-2 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {INVITED_SPEAKERS.map((speaker, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[240px] md:w-[250px] text-center snap-start group flex flex-col items-center bg-white/60 hover:bg-white p-4 rounded-2xl border border-transparent hover:border-gray-200/80 hover:shadow-xl transition-all duration-300"
              >
                {/* Round Speaker Image */}
                <div className="w-44 h-44 md:w-48 md:h-48 mb-5 overflow-hidden rounded-full border-4 border-[#ECDCDE]/60 group-hover:border-[#AE0012] transition-all duration-300 shadow-[0_8px_25px_rgb(0,0,0,0.08)] group-hover:shadow-[0_12px_35px_rgba(174,0,18,0.25)] relative bg-gray-100 flex-shrink-0">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#AE0012]/0 group-hover:bg-[#AE0012]/5 transition-colors duration-300 rounded-full pointer-events-none"></div>
                </div>

                {/* Speaker Info */}
                <h4 className="font-bold text-base md:text-lg text-gray-900 group-hover:text-[#AE0012] transition-colors duration-300 mb-1.5 leading-snug min-h-[3.25rem] flex items-center justify-center">
                  {speaker.name}
                </h4>
                <p className="text-xs md:text-sm text-gray-600 font-medium leading-relaxed px-1 min-h-[3.5rem] flex items-center justify-center text-center">
                  {speaker.affiliation}
                </p>
              </div>
            ))}
          </div>

          {/* Right Button */}
          <button
            onClick={() => handleScroll("right")}
            className="absolute -right-4 md:-right-6 lg:-right-8 z-30 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/95 backdrop-blur-sm border border-gray-200 shadow-md hover:shadow-xl flex items-center justify-center text-gray-700 hover:text-white hover:bg-[#AE0012] hover:border-[#AE0012] transition-all duration-300 focus:outline-none"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}