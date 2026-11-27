import type { ServiceId } from "../data/site.ts";
import { SERVICES } from "../data/site.ts";

export interface BriefInput {
  readonly services: ReadonlyArray<ServiceId>;
  readonly name: string;
  readonly businessName: string;
  readonly budget: string;
  readonly notes: string;
}

export interface BriefValidationErrors {
  services?: string;
  name?: string;
  businessName?: string;
}

export interface BriefValidationResult {
  readonly valid: boolean;
  readonly errors: BriefValidationErrors;
}

const SERVICE_LABEL_BY_ID: Record<ServiceId, string> = SERVICES.reduce<
  Record<ServiceId, string>
>(
  (acc, item) => {
    acc[item.id] = item.title;
    return acc;
  },
  {
    "desain-logo": "Desain Logo & Visual Branding",
    "desain-kemasan": "Desain Kemasan Produk",
    "gambar-promosi": "Gambar Promosi Produk",
  },
);

export function validateBrief(input: BriefInput): BriefValidationResult {
  const errors: BriefValidationErrors = {};

  if (input.services.length === 0) {
    errors.services = "Pilih minimal satu layanan yang Anda butuhkan.";
  }

  if (input.name.trim().length === 0) {
    errors.name = "Masukkan nama Anda terlebih dahulu.";
  }

  if (input.businessName.trim().length === 0) {
    errors.businessName = "Masukkan nama bisnis atau produk Anda.";
  }

  const valid =
    errors.services === undefined &&
    errors.name === undefined &&
    errors.businessName === undefined;

  return { valid, errors };
}

export function formatBriefMessage(input: BriefInput): string {
  const serviceNames =
    input.services.length > 0
      ? input.services.map((id) => SERVICE_LABEL_BY_ID[id]).join(", ")
      : "Belum dipilih";
  const cleanName = input.name.trim();
  const cleanBusiness = input.businessName.trim();
  const cleanBudget = input.budget.trim() || "Belum ditentukan / diskusi dulu";
  const cleanNotes = input.notes.trim() || "-";

  return [
    "Halo Agan Branding, saya ingin konsultasi proyek desain:",
    "",
    `• Nama: ${cleanName}`,
    `• Bisnis / Produk: ${cleanBusiness}`,
    `• Layanan dibutuhkan: ${serviceNames}`,
    `• Perkiraan Budget: ${cleanBudget}`,
    `• Catatan Singkat: ${cleanNotes}`,
  ].join("\n");
}

export function sanitizePhoneNumber(raw: string): string {
  return raw.replaceAll(/\D/g, "");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = sanitizePhoneNumber(phoneNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
