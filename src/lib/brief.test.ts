import { describe, expect, it } from "vitest";
import {
  buildWhatsAppUrl,
  formatBriefMessage,
  sanitizePhoneNumber,
  validateBrief,
} from "./brief.ts";

describe("validateBrief", () => {
  it("accepts valid input even when optional budget and notes are omitted", () => {
    const result = validateBrief({
      businessName: "Kopi Nusantara",
      budget: "",
      name: "Budi Santoso",
      notes: "",
      services: ["desain-logo", "desain-kemasan"],
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("rejects empty services, whitespace-only name, and whitespace-only businessName", () => {
    const result = validateBrief({
      businessName: "   ",
      budget: "Rp 2 – 5 Juta",
      name: "   ",
      notes: "Butuh cepat",
      services: [],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.services).toBeTruthy();
    expect(result.errors.name).toBeTruthy();
    expect(result.errors.businessName).toBeTruthy();
  });
});

describe("formatBriefMessage", () => {
  it("maps service ids to readable Indonesian titles and fills default budget text when empty", () => {
    const message = formatBriefMessage({
      businessName: "Kopi Senja",
      budget: "",
      name: "  Sari  ",
      notes: "  Logo dan pouch 250g  ",
      services: ["desain-logo", "gambar-promosi"],
    });

    expect(message).toContain("Sari");
    expect(message).toContain("Kopi Senja");
    expect(message).toContain("Desain Logo & Visual Branding");
    expect(message).toContain("Gambar Promosi Produk");
    expect(message).toContain("Belum ditentukan / diskusi dulu");
    expect(message).toContain("Logo dan pouch 250g");
  });
});

describe("sanitizePhoneNumber & buildWhatsAppUrl", () => {
  it("strips non-digit characters from formatted phone numbers", () => {
    expect(sanitizePhoneNumber("+62 812-0000-0000")).toBe("6281200000000");
  });

  it("encodes special characters like &, #, %, ?, and newlines cleanly", () => {
    const url = buildWhatsAppUrl(
      "+62 812-0000-0000",
      "Halo Agan Branding!\nProduk: Kopi & Teh #1 (100% Arabika)?",
    );

    expect(url.startsWith("https://wa.me/6281200000000?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(decoded).toBe("Halo Agan Branding!\nProduk: Kopi & Teh #1 (100% Arabika)?");
  });
});
