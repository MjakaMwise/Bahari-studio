"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";

// 🎨 Fonts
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

const CreativeProject: React.FC = () => {
  return (
    <section className="w-full h-screen flex justify-center items-center bg-gray-100 overflow-hidden">
      <div className="w-full h-full bg-white flex flex-col md:flex-row border border-gray-200 overflow-hidden">
        {/* LEFT SECTION - glides up */}
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex-1 flex flex-col justify-between bg-white p-10 md:p-16"
        >
          {/* Black vertical bar */}
          <div className="absolute left-0 top-0 h-full w-[24px] bg-black"></div>

          {/* Top small text */}
          <div
            className={`${inter.className} text-sm tracking-wide text-gray-700 pl-10 md:pl-16 pt-6`}
          >
            EST 2025
          </div>

          {/* Title */}
          <div className="pl-10 md:pl-16 flex-grow flex flex-col justify-center">
            <h1
              className={`${playfair.className} text-6xl md:text-7xl font-semibold leading-tight text-gray-900`}
            >
              CREATIVE
              <br />
              PROJECT
            </h1>

            <p
              className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
            >
              Presented by{" "}
              <span
                className={`${dancing.className} text-lg md:text-xl font-semibold`}
              >
                bahari Studio
              </span>
            </p>
          </div>
        </motion.div>

        {/* RIGHT SECTION - glides down */}
        <motion.div
          initial={{ y: -200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
        </motion.div>
      </div>
    </section>
  );
};

export default CreativeProject;
