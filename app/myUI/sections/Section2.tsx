"use client";

import React from "react";
import Image from "next/image";
import { Playfair_Display, Dancing_Script, Inter } from "next/font/google";
import { motion } from "framer-motion";
import { getImage } from "./utils/image";
import Header1 from "@/components/header";
import Inspo from "./Inspiration";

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
  <Inspo/>
  );
};

export default Section2;
