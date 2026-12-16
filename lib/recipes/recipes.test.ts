import { describe, expect, it } from "vitest";
import { durationLabel, scaleQuantity, servingChoices, videoEmbedUrl } from "./recipes";

describe("recettes", () => {
  it("écrit les durées en heures et minutes", () => {
    expect(durationLabel(45)).toBe("45 min");
    expect(durationLabel(60)).toBe("1 h");
    expect(durationLabel(105)).toBe("1 h 45");
    expect(durationLabel(null)).toBeNull();
  });

  it("adapte les quantités au nombre de personnes", () => {
    expect(scaleQuantity({ saleUnit: "kg", quantity: 1000 }, 4, 2)).toBe(500);
    expect(scaleQuantity({ saleUnit: "piece", quantity: 1 }, 4, 6)).toBe(2);
    expect(scaleQuantity({ saleUnit: "piece", quantity: 4 }, 4, 4)).toBe(4);
    expect(scaleQuantity({ saleUnit: "kg", quantity: 10 }, 4, 1)).toBe(10);
  });

  it("propose 2, 4, 6 et le nombre de base", () => {
    expect(servingChoices(4)).toEqual([2, 4, 6]);
    expect(servingChoices(8)).toEqual([2, 4, 6, 8]);
  });

  it("intègre seulement les vidéos YouTube", () => {
    expect(videoEmbedUrl("https://youtu.be/abcdefghijk")).toBe("https://www.youtube-nocookie.com/embed/abcdefghijk");
    expect(videoEmbedUrl("https://www.youtube.com/watch?v=abcdefghijk&t=3")).toBe("https://www.youtube-nocookie.com/embed/abcdefghijk");
    expect(videoEmbedUrl("https://example.com/video")).toBeNull();
  });
});
