import { useEffect, useRef, useState } from "react";
import type { ServiceId } from "../data/site.ts";
import { SERVICES, SITE_CONFIG } from "../data/site.ts";
import { useReveal } from "../hooks/useReveal.ts";
import type { BriefValidationErrors } from "../lib/brief.ts";
import {
  buildWhatsAppUrl,
  formatBriefMessage,
  validateBrief,
} from "../lib/brief.ts";

interface BriefSectionProps {
  readonly selectedServices: ReadonlyArray<ServiceId>;
  readonly lastPreselectedService: ServiceId | null;
  readonly onToggleService: (serviceId: ServiceId) => void;
  readonly onResetServices: () => void;
}

interface BriefDraft {
  name: string;
  businessName: string;
  budget: string;
  notes: string;
}

const DRAFT_STORAGE_KEY = "agan-brief-draft-v1";

interface RawBriefDraft {
  name?: unknown;
  businessName?: unknown;
  budget?: unknown;
  notes?: unknown;
}

function isRawBriefDraft(value: unknown): value is RawBriefDraft {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function loadDraft(): BriefDraft {
  if (typeof window === "undefined") {
    return { name: "", businessName: "", budget: "", notes: "" };
  }
  try {
    const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { name: "", businessName: "", budget: "", notes: "" };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isRawBriefDraft(parsed)) {
      return { name: "", businessName: "", budget: "", notes: "" };
    }
    return {
      name: asString(parsed.name),
      businessName: asString(parsed.businessName),
      budget: asString(parsed.budget),
      notes: asString(parsed.notes),
    };
  } catch {
    return { name: "", businessName: "", budget: "", notes: "" };
  }
}

export function BriefSection({
  selectedServices,
  lastPreselectedService,
  onToggleService,
  onResetServices,
}: BriefSectionProps): React.JSX.Element {
  const { ref, visible } = useReveal<HTMLElement>();
  const [initialDraft] = useState<BriefDraft>(loadDraft);
  const [name, setName] = useState(initialDraft.name);
  const [businessName, setBusinessName] = useState(initialDraft.businessName);
  const [budget, setBudget] = useState(initialDraft.budget);
  const [notes, setNotes] = useState(initialDraft.notes);
  const [errors, setErrors] = useState<BriefValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const servicesGroupRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const businessInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const payload: BriefDraft = { name, businessName, budget, notes };
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [name, businessName, budget, notes]);

  function focusFirstInvalid(validationErrors: BriefValidationErrors): void {
    if (validationErrors.services !== undefined) {
      const firstChip = servicesGroupRef.current?.querySelector("button");
      servicesGroupRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      firstChip?.focus();
      return;
    }
    if (validationErrors.name !== undefined) {
      nameInputRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      nameInputRef.current?.focus();
      return;
    }
    if (validationErrors.businessName !== undefined) {
      businessInputRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      businessInputRef.current?.focus();
    }
  }

  function toggleService(id: ServiceId): void {
    onToggleService(id);
    setSubmittedUrl(null);
    setErrors((prev) => ({ ...prev, services: undefined }));
  }

  function handleResetForm(): void {
    setName("");
    setBusinessName("");
    setBudget("");
    setNotes("");
    setErrors({});
    setSubmittedUrl(null);
    setCopyStatus(null);
    onResetServices();
    try {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const input = {
      businessName,
      budget,
      name,
      notes,
      services: selectedServices,
    };

    const result = validateBrief(input);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedUrl(null);
      focusFirstInvalid(result.errors);
      return;
    }

    setErrors({});
    const formatted = formatBriefMessage(input);
    const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, formatted);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyBrief(): Promise<void> {
    const input = {
      businessName,
      budget,
      name,
      notes,
      services: selectedServices,
    };
    const result = validateBrief(input);
    if (!result.valid) {
      setErrors(result.errors);
      setCopyStatus({
        kind: "error",
        text: "Lengkapi kolom wajib terlebih dahulu sebelum menyalin brief.",
      });
      focusFirstInvalid(result.errors);
      return;
    }

    setErrors({});
    const text = formatBriefMessage(input);

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus({ kind: "success", text: "Teks brief tersalin!" });
      window.setTimeout(() => {
        setCopyStatus(null);
      }, 2500);
    } catch {
      setCopyStatus({
        kind: "error",
        text: "Tidak dapat mengakses clipboard. Salin teks dari kotak pratinjau di bawah.",
      });
    }
  }

  const quickWhatsAppUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting,
  );

  const livePreviewMessage = formatBriefMessage({
    businessName: businessName.trim() || "(Nama bisnis/produk Anda)",
    budget,
    name: name.trim() || "(Nama Anda)",
    notes,
    services: selectedServices,
  });

  const preselectedServiceTitle =
    lastPreselectedService !== null
      ? SERVICES.find((s) => s.id === lastPreselectedService)?.title
      : undefined;

  const hasAnyInput =
    name.length > 0 ||
    businessName.length > 0 ||
    budget.length > 0 ||
    notes.length > 0;

  return (
    <section
      className={`brief-section reveal ${visible ? "is-visible" : ""}`}
      id="kontak"
      ref={ref}
    >
      <div className="container">
        <div className="brief-layout">
          <div className="brief-aside">
            <div>
              <h2 className="section-title">
                Ceritakan Produk Anda, Mari Kita Buat Lebih Menjual
              </h2>
            </div>

            <p>
              Isi brief singkat ini agar kami langsung memahami kebutuhan logo,
              kemasan, atau visual promosi Anda—lalu obrolan otomatis berlanjut
              di WhatsApp dengan ringkasan yang sudah rapi.
            </p>

            <div className="brief-reassurance">
              <strong>Konsultasi awal gratis · Estimasi balasan &lt; 2 jam kerja</strong>
              <span>Senin–Sabtu · Draft brief tersimpan otomatis di tab ini</span>
            </div>

            <div className="quick-wa-card">
              <span className="mono-label">Jalur Cepat WhatsApp</span>
              <p>
                Lebih nyaman ngobrol santai dulu tanpa mengisi form? Langsung
                chat via WhatsApp.
              </p>
              <a
                className="btn btn-secondary"
                href={quickWhatsAppUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Chat Langsung via WhatsApp ↗
              </a>
            </div>
          </div>

          <form
            className="brief-form-card"
            noValidate
            onSubmit={handleSubmit}
          >
            {preselectedServiceTitle ? (
              <div className="brief-selection-notice" role="status">
                Layanan terpilih otomatis:{" "}
                <strong>{preselectedServiceTitle}</strong>. Anda bisa menambah
                atau mengubah pilihan di bawah.
              </div>
            ) : null}

            <div className="form-group" ref={servicesGroupRef}>
              <div className="form-label-row">
                <span className="form-label" id="brief-services-label">
                  Layanan yang Dibutuhkan *{" "}
                  <span className="form-label-optional">
                    (bisa pilih lebih dari satu)
                  </span>
                </span>
                {hasAnyInput ? (
                  <button
                    className="form-reset-btn"
                    onClick={handleResetForm}
                    type="button"
                  >
                    Reset form
                  </button>
                ) : null}
              </div>
              <div
                aria-describedby={
                  errors.services ? "brief-services-error" : undefined
                }
                aria-labelledby="brief-services-label"
                className="chip-group"
                role="group"
              >
                {SERVICES.map((service) => {
                  const selected = selectedServices.includes(service.id);
                  return (
                    <button
                      aria-pressed={selected}
                      className={`select-chip ${selected ? "is-selected" : ""}`}
                      key={service.id}
                      onClick={() => {
                        toggleService(service.id);
                      }}
                      type="button"
                    >
                      {service.title}
                    </button>
                  );
                })}
              </div>
              {errors.services ? (
                <p
                  className="field-error"
                  id="brief-services-error"
                  role="alert"
                >
                  {errors.services}
                </p>
              ) : null}
            </div>

            <div className="form-row-2 form-group">
              <div>
                <label className="form-label" htmlFor="brief-name">
                  Nama Anda *
                </label>
                <input
                  aria-describedby={errors.name ? "brief-name-error" : undefined}
                  aria-invalid={errors.name !== undefined}
                  autoComplete="name"
                  className="form-input"
                  id="brief-name"
                  onChange={(event) => {
                    setName(event.target.value);
                    setSubmittedUrl(null);
                    if (errors.name !== undefined) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Contoh: Budi Santoso"
                  ref={nameInputRef}
                  type="text"
                  value={name}
                />
                {errors.name ? (
                  <p className="field-error" id="brief-name-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="form-label" htmlFor="brief-business">
                  Nama Bisnis / Produk *
                </label>
                <input
                  aria-describedby={
                    errors.businessName ? "brief-business-error" : undefined
                  }
                  aria-invalid={errors.businessName !== undefined}
                  autoComplete="organization"
                  className="form-input"
                  id="brief-business"
                  onChange={(event) => {
                    setBusinessName(event.target.value);
                    setSubmittedUrl(null);
                    if (errors.businessName !== undefined) {
                      setErrors((prev) => ({
                        ...prev,
                        businessName: undefined,
                      }));
                    }
                  }}
                  placeholder="Contoh: Keripik Jamur Sweetoes"
                  ref={businessInputRef}
                  type="text"
                  value={businessName}
                />
                {errors.businessName ? (
                  <p
                    className="field-error"
                    id="brief-business-error"
                    role="alert"
                  >
                    {errors.businessName}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="form-group">
              <span className="form-label">
                Kisaran Budget{" "}
                <span className="form-label-optional">(opsional)</span>
              </span>
              <div className="chip-group">
                {SITE_CONFIG.budgetOptions.map((option) => {
                  const selected = budget === option;
                  return (
                    <button
                      aria-pressed={selected}
                      className={`select-chip ${selected ? "is-selected" : ""}`}
                      key={option}
                      onClick={() => {
                        setBudget((prev) => (prev === option ? "" : option));
                        setSubmittedUrl(null);
                      }}
                      type="button"
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="brief-notes">
                Ceritakan Singkat Produk &amp; Kebutuhan Anda{" "}
                <span className="form-label-optional">(opsional)</span>
              </label>
              <textarea
                className="form-textarea"
                id="brief-notes"
                onChange={(event) => {
                  setNotes(event.target.value);
                  setSubmittedUrl(null);
                }}
                placeholder="Misal: Produk snack baru untuk masuk toko oleh-oleh & marketplace, butuh logo + standing pouch 250g."
                rows={3}
                value={notes}
              />
            </div>

            <div className="brief-preview" aria-live="polite">
              <span className="mono-label">Pratinjau Pesan WhatsApp</span>
              <pre>{livePreviewMessage}</pre>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit">
                Kirim Brief ke WhatsApp →
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  void handleCopyBrief();
                }}
                type="button"
              >
                Salin Teks Brief
              </button>
              {copyStatus ? (
                <span
                  className={
                    copyStatus.kind === "error"
                      ? "copy-feedback copy-feedback-error"
                      : "copy-feedback"
                  }
                  role="status"
                >
                  {copyStatus.text}
                </span>
              ) : null}
            </div>

            {submittedUrl ? (
              <div className="brief-handoff-note" role="status">
                <span>
                  WhatsApp siap dibuka dengan ringkasan brief Anda.
                </span>{" "}
                <a
                  href={submittedUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Tidak terbuka otomatis? Buka WhatsApp di sini ↗
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
