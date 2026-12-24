"use client";

import React from "react";
import Image from "next/image";
import { playfair, dancing, inter } from "@/app/fonts";
import { motion } from "framer-motion";
import { getImage } from "./utils/image";
const Section1: React.FC = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20  overflow-hidden">
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        {/* LEFT TEXT SECTION */}
        <div className="md:w-1/2 text-center md:text-left z-10 md:mr-50">
          <p
            className={`${inter.className} mt-6 text-gray-800 text-sm md:text-base`}
          >
            EST 2025
          </p>
          <h1
            className={`${playfair.className} text-5xl sm:text-6xl md:text-7xl font-semibold leading-tight text-gray-900`}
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
              Bahari Studio
            </span>
          </p>
        </div>
      </motion.div>

      {/* RIGHT IMAGE SECTION */}

      <div className="relative w-full md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
        {/* Decorative Dots Background */}
        <div className="absolute top-0 right-0 w-[320px] h-[320px] grid grid-cols-12 gap-3 opacity-30 translate-x-10 -translate-y-10">
          {Array.from({ length: 144 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-white rounded-full"></div>
          ))}
        </div>

        <motion.div
         className="w-full max-w-[420px]"
         initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="relative z-10 w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden shadow-lg">
            <div className="w-full h-full bg-none flex items-center justify-center">
              <span className="text-gray-400 text-lg font-medium bg-white">
                <Image
                  src={getImage("13","png")}
                  alt="Carved wooden chair with lattice sides"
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

export default Section1;
