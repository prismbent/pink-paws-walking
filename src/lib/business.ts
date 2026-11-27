export const business = {
  name: "Dog Nerds",
  tagline: "Professional Pet Care Services",
  values: ["Reliable", "Experienced", "Insured"],
  phone: "(781) 801-4847",
  phoneHref: "tel:+17818014847",
  smsHref: "sms:+17818014847",
  email: "nerds4dogs@gmail.com",
  bookHref: "mailto:nerds4dogs@gmail.com?subject=Booking%20request",
  offer: "First Service Free!",
  serviceArea: "Proudly serving Santa Monica and surrounding areas",
  areasServed: ["Santa Monica"],
};

/** The person behind Dog Nerds — the owner's own words. */
export const owner = {
  name: "Andrew",
  bio: "Five years of hands-on experience, a sharp eye for dog body language, and training in dog CPR. Your dog’s safety comes first, every visit.",
  /** The owner's cat, and what the name means. */
  cat: { name: "Lucifier", meaning: "Bringer of Light" },
};

export type ServiceOption = { price: number; label: string };

export type Service = {
  slug: string;
  name: string;
  description: string;
  options: ServiceOption[];
  /** Price for each additional dog, when offered. */
  extraDog?: number;
  note?: string;
  /** What the service includes, restated from the owner's own descriptions. */
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "individual-walks",
    name: "Individual Walks",
    description:
      "A private walk designed just for your dog. Whether they need extra attention, a slower pace, or simply enjoy one-on-one time, we'll make every walk safe, fun, and enriching.",
    options: [
      { price: 32, label: "30 minutes" },
      { price: 45, label: "60 minutes" },
    ],
    extraDog: 15,
    highlights: ["One-on-one time, just your dog", "Goes at your dog's pace, great for dogs who need extra attention or a slower walk", "Safe, fun and enriching every time"],
  },
  {
    slug: "pack-walks",
    name: "Pack Walks",
    description: "For dogs that want to socialize with other pups while getting their steps in!",
    options: [{ price: 40, label: "60 minute group walk" }],
    extraDog: 10,
    highlights: ["A group walk with other pups", "Social time and exercise in one outing", "A full 60 minutes"],
  },
  {
    slug: "hiking",
    name: "Hiking",
    description: "For dogs looking for more exercise and adventure!",
    options: [{ price: 65, label: "60 minute hike" }],
    extraDog: 15,
    note: "Weekends only",
    highlights: ["A full 60 minute hike", "Great for high-energy, adventurous dogs", "Weekends only"],
  },
  {
    slug: "pet-visits",
    name: "Pet Visits",
    description:
      "For pets that need to stay in the comfort of their own home. We will feed, give fresh water, clean litter boxes, administer medication and anything else your furry friend needs!",
    options: [{ price: 32, label: "30 minute visit" }],
    highlights: ["Your pet stays in the comfort of their own home", "Feeding and fresh water", "Litter boxes cleaned", "Medication given", "Anything else your furry friend needs"],
  },
  {
    slug: "overnight-sitting",
    name: "Overnight Pet Sitting",
    description:
      "Includes potty breaks in the morning and before bed. We'll also feed, give fresh water, administer any medications, and give them lots of love and attention!",
    options: [{ price: 100, label: "per night" }],
    extraDog: 20,
    note: "Additional walks charged separately",
    highlights: ["Potty breaks in the morning and before bed", "Feeding and fresh water", "Any medications given", "Lots of love and attention", "Additional walks charged separately"],
  },
];

/** Lowest price across all services, for "from $X" copy. */
export const startingPrice = Math.min(...services.flatMap((s) => s.options.map((o) => o.price)));

/** Email link that pre-fills the subject with the chosen service. */
export function bookHrefFor(service: Pick<Service, "name">) {
  return `mailto:${business.email}?subject=${encodeURIComponent(`Booking request: ${service.name}`)}`;
}
