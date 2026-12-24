"use client";

import Image from "next/image";
import { gallery } from "@/app/myUI/pieces";
import Head from "./Head";

export default function Gallery() {
  return (
    <div className="mx-auto w-full max-w-7xl pb-20">
      <Head
        title="From the Workshop"
        title2=""
        content="Furniture, screens and signs in the same spirit: carved, woven and put together by hand."
      />
      <div className="columns-1 gap-4 sm:columns-2 md:px-4 lg:columns-3">
        {gallery.map(({ src, title }) => (
          <figure key={src} className="mb-6 break-inside-avoid">
            <Image
              src={src}
              alt={title}
              width={800}
              height={800}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="mt-2 text-sm text-neutral-600">
              {title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
