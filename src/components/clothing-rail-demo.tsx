"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "bone-tee",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    color: "#EFEBE2",
    tag: "$48",
    description: "240 gsm organic cotton with a ribbed crew neck.",
    details: ["240 gsm", "Regular fit", "Ribbed crew neck"],
    hanger: "wood",
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/bone-tee-front.png",
    backImage: import.meta.env.BASE_URL + "garments/bone-tee-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/bone-tee-side.png",
  },
  {
    id: "cc-graphic",
    name: "Graphic tee · CCgather",
    kind: "tee",
    color: "#101214",
    tag: "$52",
    description: "Black tee with the CCgather wordmark printed front and back.",
    details: ["240 gsm", "Regular fit", "Screen print"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/cc-graphic-front.png",
    backImage: import.meta.env.BASE_URL + "garments/cc-graphic-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/cc-graphic-side.png",
  },
  {
    id: "oxford-sky",
    name: "Oxford shirt · Sky",
    kind: "shirt",
    color: "#A3D3EB",
    tag: "$74",
    description: "Pale sky oxford with a button-down collar and a tiny Maestiq embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/oxford-sky-front.png",
    backImage: import.meta.env.BASE_URL + "garments/oxford-sky-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/oxford-sky-side.png",
  },
  {
    id: "cardigan-olive",
    name: "Knit cardigan · Olive",
    kind: "knit",
    color: "#758151",
    tag: "$96",
    description: "Chunky olive wool cardigan with wooden buttons and ribbed trims.",
    details: ["Lambswool", "Wooden buttons", "V-neck"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/cardigan-olive-front.png",
    backImage: import.meta.env.BASE_URL + "garments/cardigan-olive-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/cardigan-olive-side.png",
  },
  {
    id: "hoodie-heather",
    name: "Hoodie · Maestiq",
    kind: "hoodie",
    color: "#A0A5AB",
    tag: "$88",
    description: "Heather fleece hoodie with the Maestiq wordmark across the chest.",
    details: ["400 gsm fleece", "Kangaroo pocket", "Chest print"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/hoodie-heather-front.png",
    backImage: import.meta.env.BASE_URL + "garments/hoodie-heather-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/hoodie-heather-side.png",
  },
  {
    id: "sweat-lilac",
    name: "Crewneck sweatshirt · Lilac",
    kind: "knit",
    color: "#CCB2E0",
    tag: "$78",
    description: "Muted lilac fleece crewneck with a raised DHxWHY puff print.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/sweat-lilac-front.png",
    backImage: import.meta.env.BASE_URL + "garments/sweat-lilac-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/sweat-lilac-side.png",
  },
  {
    id: "polo-forest",
    name: "Piqué polo · Forest",
    kind: "tee",
    color: "#185B37",
    tag: "$62",
    description: "Forest piqué polo with a bone CCgather embroidery on the chest.",
    details: ["Piqué knit", "Two-button placket", "Embroidered"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/polo-forest-front.png",
    backImage: import.meta.env.BASE_URL + "garments/polo-forest-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/polo-forest-side.png",
  },
  {
    id: "henley-brick",
    name: "Henley · Brick",
    kind: "knit",
    color: "#B05139",
    tag: "$56",
    description: "Dusty brick henley with a three-button placket, worn in from day one.",
    details: ["Slub cotton", "Three buttons", "Long sleeve"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/henley-brick-front.png",
    backImage: import.meta.env.BASE_URL + "garments/henley-brick-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/henley-brick-side.png",
  },
  {
    id: "breton",
    name: "Breton long sleeve",
    kind: "knit",
    color: "#E4DFD3",
    tag: "$58",
    description: "Classic ink-and-bone Breton stripe with a boat neck.",
    details: ["220 gsm", "Boat neck", "Long sleeve"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/breton-front.png",
    backImage: import.meta.env.BASE_URL + "garments/breton-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/breton-side.png",
  },
  {
    id: "oversized-ochre",
    name: "Oversized tee · CCgather",
    kind: "tee",
    color: "#DE9C31",
    tag: "$52",
    description: "Boxy ochre tee with a small chest mark and a large CCgather back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    photoTop: "-3%",
    image: import.meta.env.BASE_URL + "garments/oversized-ochre-front.png",
    backImage: import.meta.env.BASE_URL + "garments/oversized-ochre-back.png",
    sideImage: import.meta.env.BASE_URL + "garments/oversized-ochre-side.png",
  },
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <div data-rail-demo>
      <ClothingRailHero
        className="flex min-h-svh flex-col"
        items={RAIL_DEMO_ITEMS}
        hanger="wood"
        eyebrow="New season · Ten pieces on the rail"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        collectionLabel="Browse the collection"
        autoplay={autoplay}
      />
    </div>
  );
}
