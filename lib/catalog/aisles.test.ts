import { describe, expect, it } from "vitest";
import { groupAisles } from "./aisles";
import type { Category } from "./types";

const cat = (id: number, name: string, parentId: number | null = null): Category => ({ id, slug: name.toLowerCase(), name, parentId, showOnHome: false });

describe("groupAisles", () => {
  it("nests sub-categories under their parent", () => {
    const aisles = groupAisles([cat(1, "Epicerie"), cat(2, "Cereales", 1), cat(3, "Boissons")]);

    expect(aisles.map((a) => a.category.name)).toEqual(["Epicerie", "Boissons"]);
    expect(aisles[0].children.map((c) => c.name)).toEqual(["Cereales"]);
  });

  it("keeps an orphan at the top level", () => {
    expect(groupAisles([cat(2, "Orpheline", 99)]).map((a) => a.category.name)).toEqual(["Orpheline"]);
  });
});
