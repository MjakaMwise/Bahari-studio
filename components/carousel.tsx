"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { getImage } from "@/app/myUI/sections/utils/image";


import Head from "./Head";

export default function ImgCarousel() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20">
      <Head
        title="Final Artworks and Their Impact" title2=""
        content="Below are examples of what we do at Bahari Studio. We begin by sketching concepts inspired by diffrent patterns    translating cultural patterns and ideas into detailed design drawings. From there, we bring the designs to life through wood and metal craftsmanship, blending traditional techniques with modern aesthetics.
This final piece shows how a simple idea can be developed through our consulting and design process into a finished artwork that celebrates culture while fitting into modern spaces.
"
      />
      <Carousel items={cards} />
    </div>
  );
}



const data = [
  {
    category: "Designing  - Bahari Lounge Chair",
    title: "Sketching",
    src: getImage("25"),
   content: <Head title="Bahari Lounge Chair" content=""  title2=""/>,
  },

  {
    category: "Implementation - Bahari Lounge Chair",
    title: "Concept to Creation",
    src: getImage("1"),
    content: <Head title="Bahari Lounge Chair" content=""  title2=""/>,
  },

  {
    category: "Designing - Geza Kiti Concept",
    title: "Sketching",
    src: getImage("23"),
    content: <Head title="Geza Kiti Concept" content=""  title2=""/>,
  },

  {
    category: "Implementation - Geza Kiti Concept",
    title: "Concept to Creation",
    src: getImage("13", "png"),
    content: <Head title="Geza Kiti Concept" content=""  title2=""/>,
  },

  {
    category: "Designing - Kivuli Day",
    title: "Sketching",
    src: getImage("22"),
    content: <Head title="Kivuli Day" content=""  title2=""/>,
  },

  {
    category: "Implementation - Kivuli Day",
    title: "Concept to Creation",
    src: getImage("15"),
    content: <Head title="Kivuli Day" content=""  title2=""/>,
  },
];
