'use client'
import React from "react";
import Image from "next/image";
import { BackgroundLines } from "@/components/ui/background-lines";
import { getImage } from "@/app/myUI/sections/utils/image";

export default function BackgroundL() {
  return (
    <BackgroundLines className="flex items-center justify-center w-full flex-col px-4 z-40">
      <h2 className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
    Asatne Sana na Karibu
      </h2>
      <Image width={500} height={500} src={getImage("8")} alt={"i"} className="rounded-3xl"/>
  
    </BackgroundLines>
  );
}
