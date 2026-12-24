"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { canOrder } from "@/app/myUI/contact";

const links = [
  ["About", "#about"],
  ["Process", "#process"],
  ["Pieces", "#pieces"],
  ["Gallery", "#gallery"],
  ["Questions", "#questions"],
  ...(canOrder ? [["Order", "#order"]] : []),
];

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[45] border-b border-black/5 bg-white/90 text-[#2c3e50] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="text-lg font-bold tracking-wide">
          BAHARI STUDIO
        </a>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 flex h-12 w-12 items-center justify-center md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="menu"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col border-b bg-white px-6 pb-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-3 text-lg transition hover:text-[#a8743a] md:py-0 md:text-base"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
