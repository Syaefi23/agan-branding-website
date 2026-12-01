import { describe, expect, it } from "vitest";
import { CLIENTS } from "./clients.ts";
import { PROJECTS } from "./projects.ts";

describe("CLIENTS", () => {
  it("contains all 4 portfolio clients and 7 visualization brands (11 total)", () => {
    expect(CLIENTS).toHaveLength(11);
  });

  it("links every real portfolio client entry to a valid project slug in PROJECTS", () => {
    const projectSlugs = new Set(PROJECTS.map((project) => project.slug));
    const portfolioClients = CLIENTS.filter(
      (client) => client.kind === "portfolio-image",
    );

    expect(portfolioClients).toHaveLength(PROJECTS.length);
    for (const client of portfolioClients) {
      expect(client.isPlaceholder).toBe(false);
      expect(projectSlugs.has(client.projectSlug)).toBe(true);
    }
  });

  it("marks all 7 additional requested brands as visualization placeholders", () => {
    const visualizationNames = CLIENTS.filter((client) => client.isPlaceholder).map(
      (client) => client.name,
    );

    expect(visualizationNames).toEqual([
      "Google",
      "Mie Gacoan",
      "NASA",
      "Tesla",
      "Arabian Aramco",
      "Pertamina",
      "Gerindra",
    ]);
  });
});
