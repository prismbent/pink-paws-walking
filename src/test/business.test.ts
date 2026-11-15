import { describe, expect, it } from "vitest";
import { business, services, startingPrice } from "@/lib/business";

const byName = (name: string) => services.find((s) => s.name === name);

describe("Dog Nerds prices", () => {
  it("individual walks are $32 for 30 min and $45 for 60 min, +$15 per extra dog", () => {
    const s = byName("Individual Walks");
    expect(s?.options.map((o) => o.price)).toEqual([32, 45]);
    expect(s?.extraDog).toBe(15);
  });

  it("pack walks are $40, +$10 per extra dog", () => {
    expect(byName("Pack Walks")?.options[0]?.price).toBe(40);
    expect(byName("Pack Walks")?.extraDog).toBe(10);
  });

  it("hiking is $65, weekends only, +$15 per extra dog", () => {
    const s = byName("Hiking");
    expect(s?.options[0]?.price).toBe(65);
    expect(s?.note).toBe("Weekends only");
    expect(s?.extraDog).toBe(15);
  });

  it("pet visits are $32 with no extra-dog fee", () => {
    expect(byName("Pet Visits")?.options[0]?.price).toBe(32);
    expect(byName("Pet Visits")?.extraDog).toBeUndefined();
  });

  it("overnight sitting is $100 per night, +$20 per extra dog", () => {
    expect(byName("Overnight Pet Sitting")?.options[0]?.price).toBe(100);
    expect(byName("Overnight Pet Sitting")?.extraDog).toBe(20);
  });

  it("prices start at $32", () => {
    expect(startingPrice).toBe(32);
  });

  it("bookings go to the Dog Nerds email", () => {
    expect(business.bookHref.startsWith("mailto:nerds4dogs@gmail.com")).toBe(true);
  });
});
