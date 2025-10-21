"use client";
import { Playfair_Display } from "next/font/google";


// 🎨 Import Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});
import React from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

export default function Futures() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <div className="mt-60 w-full">
        <h2 className={`${playfair.className}  relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100`}>
          Reflections and Future Plans
        </h2>
        <p className={`relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500 text-[120%]`}>
            <br/>
          The Goal is t o grow Bahari Studio into a space that blends Swahili
          heritage with modern design, offering unique art pieces, custom
          sketches and consulting services, while expanding our reach through
          collaborations, workshops and sustainable practices.
        </p>
      </div>
    </div>
  );
}
