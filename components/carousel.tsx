"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { getImage } from "@/app/myUI/sections/utils/image";
import { motion } from "framer-motion";
import Image from "next/image";
import { Inter } from "next/font/google";
import Head from "./headers";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function ImgCarousel() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20">
      <Head
        title="Final Artworks and Their Impact"
        content="Below are examples of what we do at Bahari Studio. We begin by sketching concepts inspired by diffrent patterns    translating cultural patterns and ideas into detailed design drawings. From there, we bring the designs to life through wood and metal craftsmanship, blending traditional techniques with modern aesthetics.
This final piece shows how a simple idea can be developed through our consulting and design process into a finished artwork that celebrates culture while fitting into modern spaces.
"
      />
      <Carousel items={cards} />
    </div>
  );
}

interface ContProps {
  title: string;
  content: string;
}
const DummyContent = ({ title, content }: ContProps) => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                {title}
              </span>{" "}
              {content}
            </p>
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
                      src={getImage("13", "png")}
                      alt="Creative Project"
                      width={900}
                      height={400}
                      className="object-cover rounded-md"
                    />
                  </span>
                </div>
              </div>{" "}
            </motion.div>
          </div>
        );
      })}
    </>
  );
};

const data = [
  {
    category: "Designing  - Bahari Lounge Chair",
    title: "Sketching",
    src: getImage("25"),
    content: <DummyContent title="Hello World" content="Hello World 2" />,
  },

  {
    category: "Implementation - Bahari Lounge Chair",
    title: "Concept to Creation",
    src: getImage("1"),
    content: <Head title="Bahari Lounge Chair" content="hello" />,
  },

  {
    category: "Designing - Geza Kiti Concept",
    title: "Sketching",
    src: getImage("23"),
  },

  {
    category: "Implementation - Geza Kiti Concept",
    title: "Concept to Creation",
    src: getImage("13","png"),
  },

  {
    category: "Designing - Kivuli Day",
    title: "Sketching",
    src: getImage("22"),
  },

  {
    category: "Implementation - Kivuli Day",
    title: "Concept to Creation",
    src: getImage("15"),
  },
];
