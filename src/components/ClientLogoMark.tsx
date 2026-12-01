import type { ClientLogoId } from "../data/clients.ts";

interface ClientLogoMarkProps {
  readonly logoId: ClientLogoId;
  readonly name: string;
}

const DISPLAY_FONT = "'Rubik', 'Schibsted Grotesk', sans-serif";
const BODY_FONT = "'Schibsted Grotesk', sans-serif";

export function ClientLogoMark({
  logoId,
  name,
}: ClientLogoMarkProps): React.JSX.Element {
  switch (logoId) {
    case "google": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="56"
          role="img"
          viewBox="0 0 220 80"
          width="176"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            fontFamily={DISPLAY_FONT}
            fontSize="36"
            fontWeight="700"
            letterSpacing="-0.03em"
            textAnchor="middle"
            x="110"
            y="52"
          >
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      );
    }

    case "mie-gacoan": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="58"
          role="img"
          viewBox="0 0 220 80"
          width="180"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Neon spicy bowl + flame badge */}
          <circle cx="38" cy="40" fill="#E6007E" r="22" />
          <path
            d="M38 23c4 4.5 6.5 8.5 5 13-1.2-2.2-2.8-3.4-4.2-4.2 1 3.8-.5 6.8-3.5 8.6a6.4 6.4 0 0 1-2.5-6.9c-2 2.2-2.7 5-1.6 7.5 1.5 3.4 4.8 4.6 7.2 4.6 4.7 0 8.1-3.6 8.1-8.2 0-5.4-3.7-10.3-8.5-14.4Z"
            fill="#FFD200"
          />
          <path
            d="M27 48.5h22a9.5 9.5 0 0 1-9.5 8.5h-3a9.5 9.5 0 0 1-9.5-8.5Z"
            fill="#00AEEF"
          />
          <text
            fill="#E6007E"
            fontFamily={DISPLAY_FONT}
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.06em"
            x="70"
            y="34"
          >
            MIE
          </text>
          <text
            fill="#00AEEF"
            fontFamily={DISPLAY_FONT}
            fontSize="22"
            fontWeight="800"
            letterSpacing="-0.02em"
            x="70"
            y="56"
          >
            GACOAN
          </text>
        </svg>
      );
    }

    case "nasa": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="62"
          role="img"
          viewBox="0 0 220 80"
          width="176"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="110" cy="40" fill="#0B3D91" r="32" />
          <circle cx="90" cy="24" fill="#FFFFFF" r="1.3" />
          <circle cx="129" cy="22" fill="#FFFFFF" r="1.2" />
          <circle cx="101" cy="59" fill="#FFFFFF" r="1.1" />
          <circle cx="127" cy="56" fill="#FFFFFF" r="1.4" />
          <ellipse
            cx="110"
            cy="40"
            rx="34"
            ry="11"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            transform="rotate(-18 110 40)"
          />
          <path
            d="M74 52L115 24l18 29-7.5-11.5L90 48l-16 4Z"
            fill="#FC3D21"
          />
          <text
            fill="#FFFFFF"
            fontFamily={DISPLAY_FONT}
            fontSize="18"
            fontWeight="800"
            letterSpacing="0.08em"
            textAnchor="middle"
            x="110"
            y="46"
          >
            NASA
          </text>
        </svg>
      );
    }

    case "tesla": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="56"
          role="img"
          viewBox="0 0 220 80"
          width="176"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stylized T emblem + TESLA wordmark */}
          <path
            d="M22 25.5c9.8-2.6 20.2-2.6 30 0l-2 4.3c-8.2-2-17.8-2-26 0l-2-4.3Zm3.2 6.8c7.4-1.5 16.2-1.5 23.6 0l-2.6 3.5h-5.8L37 60l-3.4-24.2h-5.8l-2.6-3.5Z"
            fill="#E31937"
          />
          <text
            fill="#171A20"
            fontFamily={DISPLAY_FONT}
            fontSize="24"
            fontWeight="700"
            letterSpacing="0.18em"
            x="64"
            y="49"
          >
            TESLA
          </text>
        </svg>
      );
    }

    case "arabian-aramco": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="58"
          role="img"
          viewBox="0 0 220 80"
          width="184"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Geometric radial energy emblem */}
          <circle cx="36" cy="40" fill="#E6F4FA" r="19" />
          <circle cx="36" cy="27" fill="#0072CE" r="4" />
          <circle cx="47" cy="33.5" fill="#00A3E0" r="4" />
          <circle cx="47" cy="46.5" fill="#54B948" r="4" />
          <circle cx="36" cy="53" fill="#84BD00" r="4" />
          <circle cx="25" cy="46.5" fill="#00A3E0" r="4" />
          <circle cx="25" cy="33.5" fill="#0072CE" r="4" />
          <circle cx="36" cy="40" fill="#0072CE" r="3.5" />
          <text
            fill="#0072CE"
            fontFamily={BODY_FONT}
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.02em"
            x="64"
            y="36"
          >
            arabian
          </text>
          <text
            fill="#002654"
            fontFamily={DISPLAY_FONT}
            fontSize="20"
            fontWeight="800"
            letterSpacing="-0.02em"
            x="64"
            y="55"
          >
            aramco
          </text>
        </svg>
      );
    }

    case "pertamina": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="56"
          role="img"
          viewBox="0 0 220 80"
          width="184"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Three-chevron dynamic P mark */}
          <path d="M27 21h14l-5 11H22l5-11Z" fill="#0066B3" />
          <path d="M37 21h13l-6 14H31l6-14Z" fill="#8DC63F" />
          <path d="M22 36h17l-6 18H18l4-18Z" fill="#ED1C24" />
          <text
            fill="#002654"
            fontFamily={DISPLAY_FONT}
            fontSize="20"
            fontWeight="800"
            letterSpacing="0.03em"
            x="58"
            y="47"
          >
            PERTAMINA
          </text>
        </svg>
      );
    }

    case "gerindra": {
      return (
        <svg
          aria-label={`Logo visualisasi ${name}`}
          fill="none"
          height="58"
          role="img"
          viewBox="0 0 220 80"
          width="180"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Red & gold eagle shield emblem */}
          <rect
            fill="#FFFFFF"
            height="42"
            rx="8"
            stroke="#D92323"
            strokeWidth="2.5"
            width="42"
            x="16"
            y="19"
          />
          <path
            d="M37 25c4.5 2.4 7.5 6.8 8.5 11.2l-5.2-1.8 3.2 5.4-6.5-1.5-6.5 1.5 3.2-5.4-5.2 1.8c1-4.4 4-8.8 8.5-11.2Z"
            fill="#F5A623"
          />
          <path
            d="M27 42h20l-4.2 11.5L37 56l-5.8-2.5L27 42Z"
            fill="#D92323"
          />
          <text
            fill="#991B1B"
            fontFamily={DISPLAY_FONT}
            fontSize="21"
            fontWeight="800"
            letterSpacing="0.03em"
            x="68"
            y="47"
          >
            GERINDRA
          </text>
        </svg>
      );
    }
  }
}
