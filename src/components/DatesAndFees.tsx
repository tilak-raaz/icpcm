import React from "react";
import { Croissant_One, Playfair_Display } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function DatesAndFees() {
  const dates = [
    {
      event: "Abstract Notification Starts",
      date: "July 1, 2026",
    },
    {
      event: "Abstract Submission Closes",
      date: "September 30, 2026",
    },
    {
      event: "Registration Opens",
      date: "October 16, 2026",
    },
    {
      event: "Deadline for Early Bird Registration",
      date: "November 10, 2026",
    },
    {
      event: "Deadline for Late Registration",
      date: "November 30, 2026",
    },
    {
      event: "Full Paper Submission",
      date: "To be notified soon",
    },
    {
      event: "Conference",
      date: "December 3–5, 2026",
    },
  ];

  const fees = [
    {
      category: "Presenting Students",
      early: "₹ 7,000",
      late: "₹ 8,000",
    },
    {
      category: "Presenting Delegates from Academia and R&D Labs",
      early: "₹ 8,000",
      late: "₹ 10,000",
    },
    {
      category: "Presenting Delegates from Industries",
      early: "₹ 10,000",
      late: "₹ 12,000",
    },
    {
      category: "Presenting International Delegates (Online)",
      early: "US$ 150",
      late: "US$ 200",
    },
    {
      category: "Metallography / Posters",
      early: "₹ 4,000",
      late: "₹ 5,000",
    },
    {
      category: "Attendee & Accompanying Persons",
      early: "₹ 3,000",
      late: "₹ 4,000",
    },
  ];

  return (
    <section id="dates" className="pb-12 lg:pb-16 pt-16 lg:pt-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden relative">
      {/* Porous dotted background layer */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Conference Header & Brochure Banner */}
        <div className="text-center mb-20 space-y-6">
          <h1 className={`${playfairDisplay.className} text-3xl md:text-5xl font-bold text-[#AE0012] uppercase tracking-tight px-4 leading-tight`}>
            8<sup>th</sup> International Conference on <br className="hidden md:inline" />
            Processing and Characterization <br className="hidden md:inline" />
            of Materials
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 px-4 max-w-4xl mx-auto">
            Dec 3-5, 2026 | Department of Metallurgical and Materials
            Engineering, NIT Rourkela, Odisha, India – 769008
          </h2>
          <div className="mt-10 max-w-3xl mx-auto">
            <a
              href="/ICPCM 2026.pdf"
              download="ICPCM 2026.pdf"
              className="block w-full bg-[#AE0012] hover:bg-[#8e000f] transition-all duration-300 text-white py-5 px-8 text-xl md:text-2xl font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Download Brochure
            </a>
          </div>
        </div>

        {/* Section Title */}
        <div className="text-center mb-16 mt-20">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm mb-4">
            Schedule & Registration
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight`}>
            Important Dates & <span className="text-[#AE0012]">Fees</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base mt-4">
            Mark your calendars and view our registration tiers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Important Dates Table */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="py-5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-r border-b border-gray-100 w-1/2">
                      Information
                    </th>
                    <th className="py-5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100 w-1/2">
                      Dates
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {dates.map((item, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/50 transition-colors group"
                    >
                      <td className="py-6 px-4 text-sm text-gray-800 font-medium border-r border-b border-gray-100 group-hover:text-[#AE0012] transition-colors">
                        {item.event}
                      </td>
                      <td className="py-6 px-4 text-sm text-[#AE0012] font-bold border-b border-gray-100">
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm font-medium text-gray-500 text-center lg:text-left leading-relaxed px-2">
              <span className="text-[#AE0012] font-bold">*</span> Full-length
              papers will be considered for publication
              <br className="hidden lg:block" /> in the proceedings after the
              conference.
            </p>
          </div>

          {/* Registration Fees Table */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="py-5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-r border-b border-gray-100 w-5/12">
                      Category
                    </th>
                    <th className="py-5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-r border-b border-gray-100 w-4/12">
                      Early Registration<br /><span className="text-[10px] text-gray-400 font-normal lowercase">(up to Nov 10, 2026)</span>
                    </th>
                    <th className="py-5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100 w-3/12">
                      Late Registration<br /><span className="text-[10px] text-gray-400 font-normal lowercase">(Nov 11 – Dec 3, 2026)</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((fee, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/50 transition-colors group"
                    >
                      <td className="py-6 px-4 text-sm text-gray-800 font-medium border-r border-b border-gray-100 whitespace-pre-line group-hover:text-[#AE0012] transition-colors">
                        {fee.category.split("\n").map((line, i) => (
                          <React.Fragment key={i}>
                            {i > 0 ? (
                              <span className="block text-xs mt-2 text-gray-400 font-normal">
                                {line}
                              </span>
                            ) : (
                              line
                            )}
                          </React.Fragment>
                        ))}
                      </td>
                      <td className="py-6 px-4 text-sm text-gray-800 font-semibold border-r border-b border-gray-100">
                        {fee.early}
                      </td>
                      <td className="py-6 px-4 text-sm text-gray-800 font-semibold border-b border-gray-100">
                        {fee.late}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm font-medium text-gray-500 text-center lg:text-left px-2">
              <span className="text-[#AE0012] font-bold">*</span> Registration
              Fee (including GST)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
