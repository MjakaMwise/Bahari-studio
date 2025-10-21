"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { getImage } from "./utils/image";

export default function ParralaxImageEffect() {
  return <HeroParallax products={products} />;
}
export const products = [
  {
    title: "Bahari Studio Productions A",
    link: "#",
    thumbnail:getImage("1")  },
    {
    title: "Bahari Studio Productions B",
    link: "#",
    thumbnail:getImage("25")  },
      {
    title: "Bahari Studio Productions k",
    link: "#",
    thumbnail:getImage("21")  },
    {
    title: "Bahari Studio Productions ",
    link: "#",
    thumbnail:getImage("19")  },
    {
    title: "Bahari Studio Productions I",
    link: "#",
    thumbnail:getImage("20")  },
    {
    title: "Bahari Studio Productions J",
    link: "#",
    thumbnail:getImage("2")  },
    {
    title: "Bahari Studio Productions C",
    link: "#",
    thumbnail:getImage("20")  },
    {
    title: "Bahari Studio Productions D",
    link: "#",
    thumbnail:getImage("22")  },
    {
    title: "Bahari Studio Productions E",
    link: "#",
    thumbnail:getImage("19")  },
    {
    title: "Bahari Studio Productions F",
    link: "#",
    thumbnail:getImage("21")  },
    {
    title: "Bahari Studio Productions G",
    link: "#",
    thumbnail:getImage("21")  },
    {
    title: "Bahari Studio Productions H",
    link: "#",
    thumbnail:getImage("19")  },
    {
    title: "Bahari Studio Productions I",
    link: "#",
    thumbnail:getImage("20")  },
    {
    title: "Bahari Studio Productions J",
    link: "#",
    thumbnail:getImage("2")  }
];
