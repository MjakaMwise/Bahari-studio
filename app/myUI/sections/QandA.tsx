"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import QCard from "./QanACard";

export default function TextFlip() {
  return (
  <div className="w-full max-w-2xl">
      <motion.h2
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      className={cn(
        "relative mb-6 max-w-2xl text-left text-4xl leading-normal font-bold tracking-tight text-zinc-700 md:text-7xl dark:text-zinc-100",
      )}
      layout
    >
      <div className="inline-block">
     <p className="text-center">Questions & Answers</p>
        {/* <Blips /> */}
      </div>
    </motion.h2>
    <QCard/>
  </div>
  );
}
