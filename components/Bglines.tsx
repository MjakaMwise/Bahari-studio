'use client'
import React from "react";
import Image from "next/image";
import { BackgroundLines } from "@/components/ui/background-lines";
import { getImage } from "@/app/myUI/sections/utils/image";
import { canOrder } from "@/app/myUI/contact";
import OrderLinks from "./order";

export default function BackgroundL() {
  return (
    <BackgroundLines className="flex items-center justify-center w-full flex-col px-6 py-20">
      <h2 className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 text-4xl lg:text-7xl font-sans pb-10 relative z-20 font-bold tracking-tight">
        Asante Sana na Karibu
      </h2>
      {canOrder && (
        <div className="relative z-20 flex flex-col items-center pb-10">
          <p className="pb-6 text-center text-lg text-neutral-800 font-sans">
            Would you like one of our pieces, or do you have an idea of your
            own? Write to us.
          </p>
          <OrderLinks />
        </div>
      )}
      <Image width={500} height={667} src={getImage("8")} alt="Dining chair with a carved back" className="relative z-20 rounded-3xl"/>
    </BackgroundLines>
  );
}
