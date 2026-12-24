"use client";

import React from "react";
import Image from "next/image";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { pieces, type Piece } from "@/app/myUI/pieces";
import OrderLinks from "@/components/order";

import Head from "./Head";

// What an opened card shows: the photo next to the sketch it came from.
function PieceDetails({ piece }: { piece: Piece }) {
  return (
    <div className="space-y-8 text-neutral-800">
      <div className={piece.photo ? "grid gap-4 md:grid-cols-2" : ""}>
        {piece.photo && (
          <Image
            src={piece.photo}
            alt={`${piece.name}, finished piece`}
            width={900}
            height={900}
            className="h-72 w-full rounded-2xl border bg-white object-contain p-3 md:h-96"
          />
        )}
        <Image
          src={piece.drawing}
          alt={`${piece.name}, sketch`}
          width={900}
          height={900}
          style={{ backgroundColor: piece.paper }}
          className="h-72 w-full rounded-2xl border object-contain p-3 md:h-96"
        />
      </div>
      {piece.facts && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          {piece.facts.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="text-neutral-500">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      <p className="max-w-3xl text-lg">{piece.text}</p>
      <OrderLinks piece={piece.name} />
    </div>
  );
}

const cards = pieces.flatMap((piece) => {
  const content = <PieceDetails piece={piece} />;
  const sketch = {
    category: "Sketch",
    title: piece.name,
    src: piece.drawing,
    paper: piece.paper,
    content,
  };
  return piece.photo
    ? [
        sketch,
        {
          category: "Finished piece",
          title: piece.name,
          src: piece.photo,
          paper: "#ffffff",
          content,
        },
      ]
    : [sketch];
});

export default function ImgCarousel() {
  return (
    <div className="w-full h-full">
      <Head
        title="Final Artworks and Their Impact"
        title2=""
        content="Below are examples of what we do at Bahari Studio. We begin by sketching concepts inspired by different patterns, translating cultural patterns and ideas into detailed design drawings. From there, we bring the designs to life through wood and metal craftsmanship, blending traditional techniques with modern aesthetics. Press a card to see the piece next to its sketch."
      />
      <Carousel
        items={cards.map((card) => (
          <Card key={card.src} card={card} />
        ))}
      />
    </div>
  );
}
