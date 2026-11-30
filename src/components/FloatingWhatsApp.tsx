import { SITE_CONFIG } from "../data/site.ts";
import { buildWhatsAppUrl } from "../lib/brief.ts";

interface FloatingWhatsAppProps {
  readonly hidden?: boolean;
}

export function FloatingWhatsApp({
  hidden = false,
}: FloatingWhatsAppProps): React.JSX.Element | null {
  if (hidden) {
    return null;
  }

  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting,
  );

  return (
    <a
      aria-label="Konsultasi langsung lewat WhatsApp Agan Branding"
      className="floating-wa"
      href={waUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span className="floating-wa-label">Chat WhatsApp</span>
      <span aria-hidden="true" className="floating-wa-btn">
        <svg
          fill="none"
          height="24"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.31-4.99-4.37-5.14-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.71 2.14 1.18 1.05 2.17 1.38 2.47 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.41Z"
            fill="currentColor"
          />
        </svg>
        <span className="floating-wa-dot" />
      </span>
    </a>
  );
}
