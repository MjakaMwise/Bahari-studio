"use client";

import React from "react";
import Image from "next/image";
import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";
import { motion } from "framer-motion";
import { getImage } from "./utils/image";
import Header2 from "@/components/header2";

// 🎨 Import Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const Section2: React.FC = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20  overflow-hidden">
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
      <Header2/>
      </motion.div>

      {/* RIGHT IMAGE SECTION */}

      <div className="relative md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
        {/* Decorative Dots Background */}
        <div className="absolute top-0 right-0 w-[320px] h-[320px] grid grid-cols-12 gap-3 opacity-30 translate-x-10 -translate-y-10">
          {Array.from({ length: 144 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-white rounded-full"></div>
          ))}
        </div>

        <motion.div
         initial={{ y: 200, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          <div className="relative z-10 w-[420px] h-[420px] rounded-2xl overflow-hidden shadow-lg">
            <div className="w-full h-full bg-none flex items-center justify-center">
              <span className="text-gray-400 text-lg font-medium bg-white">
                <Image
                  src={getImage("13","png")}
                  alt="Creative Project"
                  width={900}
                  height={400}
                  className="object-cover rounded-md"
                />
              </span>
            </div>
          </div>{" "}
          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
            KAZI YA MIKONO
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Section2;
