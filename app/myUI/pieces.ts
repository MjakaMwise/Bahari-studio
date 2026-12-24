import { getImage } from "./sections/utils/image";

// The pieces with a sketch. Names, sizes, wood and texts are the ones printed
// on the sketches (pictures 19, 21, 23 and 25).
export interface Piece {
  name: string;
  drawing: string;
  /** The paper colour of the drawing. */
  paper: string;
  photo?: string;
  facts?: [string, string][];
  text: string;
}

export const pieces: Piece[] = [
  {
    name: "Bahari Lounge Chair",
    drawing: getImage("25-drawing"),
    paper: "#faf2f0",
    photo: getImage("1"),
    facts: [
      ["Product", "#001"],
      ["Dimensions", "80 × 75 × 85 cm"],
      ["Material", "Mvule hardwood & natural cane"],
      ["Finish", "Hand-polished wood"],
    ],
    text: "Handcrafted from solid Mvule hardwood with a woven cane backrest, the Bahari Lounge Chair blends Swahili coastal tradition with modern design. Its clean lines, tapered legs, and airy cane weave reflect the artistry of local craftsmanship while offering comfort and style. Perfect for both contemporary and heritage-inspired spaces.",
  },
  {
    name: "Songeza Kiti",
    drawing: getImage("20"),
    paper: "#ffffff",
    photo: getImage("13", "png"),
    text: "A Mashrabiya-inspired wooden lounge chair with delicately patterned lattice panels on the back and sides. The curved legs blend traditional Swahili craftsmanship with elegant modern design.",
  },
  {
    name: "Kivuli Daybed",
    drawing: getImage("22"),
    paper: "#ffffff",
    photo: getImage("15"),
    text: "A wooden daybed featuring Mashrabiya-inspired panels on the back and sides, with a modern, airy design. The pattern filters light and air beautifully, making it ideal for outdoor spaces like verandas or cozy indoor corners.",
  },
  {
    name: "Wavy Wooden Console Table",
    drawing: getImage("24"),
    paper: "#fefdf9",
    text: "A crafted wooden console table with Bahari Studio's signature wavy scalloped apron design. It features rounded corner posts with elegant ball finials, slender cylindrical legs and a clean horizontal base support.",
  },
];

// Photos of other work. A photo with confirmed: false stays off the page until
// the studio has confirmed that it shows its own work.
const photos = [
  { src: getImage("3"), title: "Living room set", confirmed: true },
  { src: getImage("7"), title: "Cabinet with lattice doors", confirmed: true },
  { src: getImage("11"), title: "Dining table with six chairs", confirmed: true },
  { src: getImage("4"), title: "Four Bahari Lounge Chairs", confirmed: true },
  { src: getImage("12"), title: "Carved sign", confirmed: true },
  { src: getImage("6"), title: "Sofas and coffee table", confirmed: true },
  { src: getImage("14"), title: "Counter with cane panels", confirmed: true },
  { src: getImage("5"), title: "Dining set with a glass top", confirmed: true },
  { src: getImage("10"), title: "Lattice screen with coloured glass", confirmed: true },
  { src: getImage("2"), title: "Lattice counter in the workshop", confirmed: true },
  { src: getImage("16"), title: "Low carved table", confirmed: false },
  { src: getImage("17"), title: "Small sofa", confirmed: false },
];

export const gallery = photos.filter((photo) => photo.confirmed);
