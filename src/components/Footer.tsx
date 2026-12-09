import React from "react";
import { Mail, Phone, MapPin, Globe2 } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 border-t border-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-white rounded-md flex items-center justify-center overflow-hidden p-1 shadow-md">
                <Image
                  src="/logo.png"
                  width={48}
                  height={48}
                  alt="ICPCM Logo"
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-2xl text-white">
                ICPCM <span className="text-gray-400">2026</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              8<sup>th</sup> International Conference on Processing and Characterization of
              Materials. Fostering global innovation and collaboration in
              materials science.
            </p>
          </div>

          {/* Live Map */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">
              Location Map
            </h4>
            <div className="w-full h-[220px] rounded-2xl overflow-hidden border border-gray-800 shadow-2xl relative z-20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.68410294154!2d84.89889987515152!3d22.252735799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a201e7f76ac208d%3A0x8f8f1d61829b49cd!2sDepartment%20of%20Metallurgical%20and%20Materials%20Engineering!5e0!3m2!1sen!2sin!4v1719225720000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="border-0 w-full h-full"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Department of Metallurgical and Materials Engineering, NIT Rourkela"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#AE0012] mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  National Institute of Technology (NIT)
                  <br />
                  Rourkela, Odisha 769008, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#AE0012] flex-shrink-0" />
                <span className="text-sm">dindask@nitrkl.ac.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#AE0012] flex-shrink-0" />
                <span className="text-sm">0661-2462566</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe2 className="w-5 h-5 text-[#AE0012] flex-shrink-0" />
                <span className="text-sm">icpcmnitr.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            {/* &copy; {new Date().getFullYear()} ICPCM. All rights reserved. */}
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            {/* <a href="#" className="hover:text-white transition-colors">
              Crafted by <span> WEBWIZ</span>
            </a> */}

          </div>
        </div>
      </div>
    </footer>
  );
}
