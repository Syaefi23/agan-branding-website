import { useState } from "react";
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
  readonly onToggleService: (serviceId: ServiceId) => void;
}

export function BriefSection({
  selectedServices,
  onToggleService,
}: BriefSectionProps): React.JSX.Element {
  const { ref, visible } = useReveal<HTMLElement>();
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<BriefValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function toggleService(id: ServiceId): void {
    onToggleService(id);
    setErrors((prev) => ({ ...prev, services: undefined }));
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
      return;
    }

    setErrors({});
    const formatted = formatBriefMessage(input);
    setSubmittedMessage(formatted);
    const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, formatted);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyBrief(): Promise<void> {
    const text =
      submittedMessage ??
      formatBriefMessage({
        businessName: businessName || "(Belum diisi)",
        budget,
        name: name || "(Belum diisi)",
        notes,
        services: selectedServices,
      });

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  const quickWhatsAppUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting,
  );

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
              <span className="mono-label">04 / Mulai Proyek</span>
              <h2>Ceritakan Produk Anda, Mari Kita Buat Lebih Menjual</h2>
            </div>

            <p>
              Isi brief singkat di samping agar kami langsung memahami kebutuhan
              logo, kemasan, atau visual promosi Anda—lalu obrolan otomatis
              berlanjut di WhatsApp dengan ringkasan yang sudah rapi.
            </p>

            <div className="quick-wa-card">
              <span className="mono-label">Jalur Cepat WhatsApp</span>
              <p style={{ fontSize: "0.9375rem" }}>
                Lebih nyaman ngobrol santai dulu tanpa mengisi form? Langsung
                chat via WhatsApp.
              </p>
              <a
                className="btn btn-cobalt"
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
            <div className="form-group">
              <span className="form-label">
                Layanan yang Dibutuhkan *{" "}
                <span className="form-label-optional">(bisa pilih lebih dari satu)</span>
              </span>
              <div className="chip-group">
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
                <p className="field-error" role="alert">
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
                  aria-invalid={errors.name !== undefined}
                  className="form-input"
                  id="brief-name"
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name !== undefined) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Contoh: Budi Santoso"
                  type="text"
                  value={name}
                />
                {errors.name ? (
                  <p className="field-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="form-label" htmlFor="brief-business">
                  Nama Bisnis / Produk *
                </label>
                <input
                  aria-invalid={errors.businessName !== undefined}
                  className="form-input"
                  id="brief-business"
                  onChange={(event) => {
                    setBusinessName(event.target.value);
                    if (errors.businessName !== undefined) {
                      setErrors((prev) => ({
                        ...prev,
                        businessName: undefined,
                      }));
                    }
                  }}
                  placeholder="Contoh: Keripik Jamur Sweetoes"
                  type="text"
                  value={businessName}
                />
                {errors.businessName ? (
                  <p className="field-error" role="alert">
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
                }}
                placeholder="Misal: Produk snack baru untuk masuk toko oleh-oleh & marketplace, butuh logo + standing pouch 250g."
                rows={3}
                value={notes}
              />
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
              {copied ? (
                <span className="copy-feedback" role="status">
                  Teks brief tersalin!
                </span>
              ) : null}
            </div>

            {submittedMessage ? (
              <div className="brief-preview" role="status">
                <span className="mono-label">
                  Ringkasan Brief Siap Kirim ke WhatsApp
                </span>
                <pre>{submittedMessage}</pre>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
