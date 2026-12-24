"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { getImage } from "./utils/image";

export default function ParralaxImageEffect() {
  return <HeroParallax products={products} />;
}

const products = [
  { title: "Bahari Lounge Chair", thumbnail: getImage("1") },
  { title: "Bahari Lounge Chair, sketch", thumbnail: getImage("25"), position: "left top" },
  { title: "Kivuli Daybed, sketch", thumbnail: getImage("21"), position: "left top" },
  { title: "Wavy Wooden Console Table, sketch", thumbnail: getImage("19"), position: "left top" },
  { title: "Songeza Kiti, sketch", thumbnail: getImage("20") },
  { title: "Lattice counter in the workshop", thumbnail: getImage("2") },
  { title: "Kivuli Daybed, sketch", thumbnail: getImage("22") },
  { title: "Carved sign", thumbnail: getImage("12") },
  { title: "Songeza Kiti, sketch", thumbnail: getImage("23"), position: "left top" },
  { title: "Wavy Wooden Console Table, sketch", thumbnail: getImage("24") },
  { title: "Counter with cane panels", thumbnail: getImage("14") },
  { title: "Armchairs and side table", thumbnail: getImage("18") },
  { title: "Songeza Kiti", thumbnail: getImage("13", "png") },
  { title: "Four Bahari Lounge Chairs", thumbnail: getImage("4") },
  { title: "Dining chair with a carved back", thumbnail: getImage("8") },
];
