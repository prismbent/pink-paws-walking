export const business = {
  name: "Petal & Paws",
  tagline: "Happy walks, wagging tails.",
  phone: "(555) 012-3456",
  phoneHref: "tel:+15550123456",
  email: "hello@petalandpaws.com",
  hours: "Mon–Sat, 7am – 7pm",
};

export type Service = {
  name: string;
  duration: string;
  price: number;
  unit: string;
  description: string;
  perks: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Quick Stroll",
    duration: "30 min",
    price: 25,
    unit: "per walk",
    description: "A cheerful midday break to stretch legs, sniff around and do their business.",
    perks: ["Solo walk", "Fresh water top-up", "Photo update"],
  },
  {
    name: "Park Adventure",
    duration: "60 min",
    price: 40,
    unit: "per walk",
    description: "A full hour of exploring, fetch and zoomies for dogs with energy to burn.",
    perks: ["Solo walk", "Play & training games", "GPS route + photos"],
    featured: true,
  },
  {
    name: "Pack Walk",
    duration: "45 min",
    price: 30,
    unit: "per walk",
    description: "Social time with a small, friendly group of up to 3 vetted pups.",
    perks: ["Max 3 dogs", "Temperament matched", "Photo update"],
  },
  {
    name: "Puppy Visit",
    duration: "20 min",
    price: 22,
    unit: "per visit",
    description: "Potty breaks, cuddles and gentle socialising for little ones under 6 months.",
    perks: ["Potty break", "Feeding if needed", "Playtime & cuddles"],
  },
];
