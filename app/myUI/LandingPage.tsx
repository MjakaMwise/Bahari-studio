"use client";

import React from "react";
import Image from "next/image";
import { playfair } from "@/app/fonts";
import { motion } from "framer-motion";
import { getImage } from "./sections/utils/image";
const LandingPage: React.FC = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between md:px-20 py-20 bg-white overflow-hidden">
      {/* LEFT TEXT SECTION */}

      <div className="md:w-1/2 text-center md:text-left z-10 md:mr-50">
        <motion.div
          className="relative flex-1 flex flex-col justify-between bg-white md:p-16"
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {" "}
          <h2
            className={`${playfair.className} text-4xl md:text-4xl font-semibold leading-tight text-gray-900`}
          >
            What is Bahari Studio
            <br />
            about?
          </h2>
          <p className="text-black text-left  mt-4">
            A Studio that blends Swahili coastal heritage with modern
            design, creating unique wood and metal art pieces inspired by
            traditional craftsmanship and also providing consultancy through
            custom art drawings and design concepts.
          </p>
        </motion.div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="relative md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
        <motion.div
          className="w-full max-w-[420px] md:mr-[70px]"
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >

        <div className="relative z-10 w-full aspect-square rounded-2xl overflow-hidden ">
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-400 text-lg font-medium">
              <Image
                src={getImage("18")}
                alt="Two carved wooden armchairs and a side table"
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
