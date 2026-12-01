import { images } from "./images";
import { owner } from "./business";

/** The Dog Nerds Family — client dogs and the owner's cat. */
export const dogs = [
  { name: "Atticus", ...images.atticus },
  { name: "Bo", ...images.bo },
  { name: "Scout", ...images.scout },
  { name: "Macy", ...images.macy },
  { name: "Cassie", ...images.cassie },
  { name: "Howie", ...images.howie },
  { name: "Rue", ...images.rue },
  { name: "Jeff", ...images.jeff },
  { name: "Grace", ...images.grace },
  { name: owner.cat.name, ...images.lucifier },
  { name: "The pack", ...images.group },
];
