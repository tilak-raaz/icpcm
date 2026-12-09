"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import { Croissant_One } from "next/font/google";

const croissantOne = Croissant_One({
  subsets: ["latin"],
  weight: ["400"],
});

const THEMATIC_FIELDS = [
  "Mineral Processing, Extractive and Process Metallurgy",
  "Advances in Ferrous Metallurgy",
  "Advances in Non-Ferrous Metallurgy",
  "Polymer, Ceramic, and Composite Materials",
  "Advanced and Functional Materials",
  "Materials for high temperature and extreme environments",
  "Materials for energy storage and renewable energy",
  "Conventional and Additive Manufacturing Processes",
  "Deformation, Fracture and Failure Analysis",
  "Corrosion, Tribology and Surface Engineering",
  "Critical Minerals and sustainable recycling",
  "Computational and AI/ML in Material Science",
];

export default function ThematicArea() {
  // Split the 12 fields into 4 rows of 3 columns
  const rows = [];
  for (let i = 0; i < THEMATIC_FIELDS.length; i += 3) {
    rows.push(THEMATIC_FIELDS.slice(i, i + 3));
  }

  return (
    <section
      id="call-papers"
      className="pt-8 lg:pt-12 pb-8 lg:pb-12 bg-gradient-to-b from-gray-50 to-white overflow-hidden relative border-t border-gray-100"
    >
      {/* Dotted background grid */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(174, 0, 18, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <p className="text-[#AE0012] font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2">
            <BookOpen size={16} />
            Scope & Scope Areas
          </p>
          <h2 className={`${croissantOne.className} text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight`}>
            Thematic <span className="text-[#AE0012]">Fields</span>
          </h2>
        </div>

        {/* Tabular Fields Presentation */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.03)] bg-white relative z-25">
          <div className="overflow-x-auto">
            <table className="min-w-[800px] md:min-w-full divide-y divide-gray-200 table-fixed border-collapse">
              <tbody className="divide-y divide-gray-200">
                {rows.map((rowFields, rowIndex) => (
                  <tr key={rowIndex} className="divide-x divide-gray-200">
                    {rowFields.map((field, colIndex) => (
                      <td
                        key={colIndex}
                        className="p-6 text-sm font-medium text-gray-800 hover:bg-red-50/20 hover:text-[#AE0012] transition-all duration-200 align-top w-1/3 group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#AE0012] mt-2 group-hover:scale-125 transition-transform shrink-0" />
                          <span className="leading-relaxed">{field}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

