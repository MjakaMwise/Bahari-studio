"use client";

import React from "react";
import Image from "next/image";
import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";
import { motion } from "framer-motion";
import { getImage } from "./sections/utils/image";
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

const LandingPage: React.FC = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 bg-white overflow-hidden">
      {/* LEFT TEXT SECTION */}

      <div className="md:w-1/2 text-center md:text-left z-10 mr-50">
        <motion.div
          className="relative flex-1 flex flex-col justify-between bg-white p-10 md:p-16"
          initial={{ x: 200, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >
          {" "}
          <h1
            className={`${playfair.className} text-4xl md:text-4xl font-semibold leading-tight text-gray-900`}
          >
            What is bahari studio
            <br />
            about ?
          </h1>
          <p className="text-black text-left  mt-4">
            A Studio that blends Swahili coastal heritage with modern
            design.Creating unique wood and metal art pieces inspired by
            traditional craftsmanship and also provide consultancy through
            custom art drawings and design concepts.
          </p>
        </motion.div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="relative md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
        {/* Image Placeholder (replace later) */}
         <motion.div
          initial={{ x: -200, opacity: 0 }}
          whileInView={{ x: -70, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
        >

        <div className="relative z-10 w-[420px] h-[420px] rounded-2xl overflow-hidden ">
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-400 text-lg font-medium">
              <Image
                src={getImage("18")}
                alt="Creative Project"
                width={800}
                height={400}
                className="object-cover rounded-md shadow-lg"
              />
            </span>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingPage;
