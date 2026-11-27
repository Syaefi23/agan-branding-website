import { describe, expect, it } from "vitest";
import { PROJECTS } from "../data/projects.ts";
import {
  filterProjects,
  findAdjacentProjects,
  parseProjectHash,
  toProjectHash,
} from "./projects.ts";

describe("filterProjects", () => {
  it("returns all projects when filter is all", () => {
    expect(filterProjects(PROJECTS, "all")).toHaveLength(PROJECTS.length);
  });

  it("returns multi-tagged HACKTA under both logo-branding and promosi-digital", () => {
    const brandingSlugs = filterProjects(PROJECTS, "logo-branding").map((p) => p.slug);
    const promoSlugs = filterProjects(PROJECTS, "promosi-digital").map((p) => p.slug);
    const packagingSlugs = filterProjects(PROJECTS, "kemasan").map((p) => p.slug);

    expect(brandingSlugs).toContain("hackta-tech-academy");
    expect(promoSlugs).toContain("hackta-tech-academy");
    expect(packagingSlugs).toEqual(["sweetoes"]);
  });

  it("returns empty array cleanly when no project matches a filter", () => {
    const onlyPackaging = filterProjects(PROJECTS, "kemasan");
    expect(filterProjects(onlyPackaging, "promosi-digital")).toEqual([]);
  });
});

describe("parseProjectHash & toProjectHash", () => {
  it("parses valid #karya/<slug> hashes and rejects malformed or unrelated ones", () => {
    expect(parseProjectHash("#karya/sweetoes")).toBe("sweetoes");
    expect(parseProjectHash("#karya/warung-nasi-kak-yanti")).toBe("warung-nasi-kak-yanti");
    expect(parseProjectHash("")).toBeNull();
    expect(parseProjectHash("#layanan")).toBeNull();
    expect(parseProjectHash("#karya/")).toBeNull();
    expect(parseProjectHash("#karya/a/b")).toBeNull();
  });

  it("formats canonical hash from slug", () => {
    expect(toProjectHash("sweetoes")).toBe("#karya/sweetoes");
  });
});

describe("findAdjacentProjects", () => {
  it("wraps around from first to last and last to first", () => {
    const first = PROJECTS.at(0);
    const last = PROJECTS.at(-1);
    expect(first && last).toBeTruthy();

    if (first && last) {
      const fromFirst = findAdjacentProjects(PROJECTS, first.slug);
      expect(fromFirst?.prev.slug).toBe(last.slug);

      const fromLast = findAdjacentProjects(PROJECTS, last.slug);
      expect(fromLast?.next.slug).toBe(first.slug);
    }
  });

  it("returns null for unknown slugs or empty lists", () => {
    expect(findAdjacentProjects(PROJECTS, "tidak-ada")).toBeNull();
    expect(findAdjacentProjects([], "sweetoes")).toBeNull();
  });
});
