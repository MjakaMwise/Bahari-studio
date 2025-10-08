"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { getImage } from "./utils/image";

export default function Inspo() {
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
    thumbnail:getImage("2")  },
    {
    title: "Bahari Studio Productions C",
    link: "#",
    thumbnail:getImage("3")  },
    {
    title: "Bahari Studio Productions D",
    link: "#",
    thumbnail:getImage("4")  },
    {
    title: "Bahari Studio Productions E",
    link: "#",
    thumbnail:getImage("5")  },
    {
    title: "Bahari Studio Productions F",
    link: "#",
    thumbnail:getImage("6")  },
    {
    title: "Bahari Studio Productions G",
    link: "#",
    thumbnail:getImage("6")  },
    {
    title: "Bahari Studio Productions H",
    link: "#",
    thumbnail:getImage("8")  },
    {
    title: "Bahari Studio Productions I",
    link: "#",
    thumbnail:getImage("9")  },
    {
    title: "Bahari Studio Productions J",
    link: "#",
    thumbnail:getImage("10")  }
];
