interface AganLogoProps {
  readonly variant?: "dark" | "light";
  readonly height?: number;
}

export function AganLogo({
  variant = "dark",
  height = 36,
}: AganLogoProps): React.JSX.Element {
  const fill = variant === "light" ? "#FFFFFF" : "#002654";

  return (
    <svg
      aria-label="Agan Branding"
      fill="none"
      height={height}
      role="img"
      viewBox="0 0 186 44"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Arch A + upward arrow cutout matching official Agan Branding mark */}
      <path
        clipRule="evenodd"
        d="M21 3C11.059 3 5 9.8 5 21v17a2.5 2.5 0 0 0 2.5 2.5h7.2A2.5 2.5 0 0 0 17.2 38V24.8h-1.1c-2 0-3-2.2-1.6-3.7l5-5.6a1.9 1.9 0 0 1 3 0l5 5.6c1.4 1.5.4 3.7-1.6 3.7h-1.1V38a2.5 2.5 0 0 0 2.5 2.5h7.2A2.5 2.5 0 0 0 37 38V21C37 9.8 30.941 3 21 3Z"
        fill={fill}
        fillRule="evenodd"
      />
      <text
        fill={fill}
        fontFamily="'Space Grotesk', 'Plus Jakarta Sans', sans-serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="-0.04em"
        x="47"
        y="26"
      >
        Agan
      </text>
      <text
        fill={fill}
        fontFamily="'JetBrains Mono', 'Plus Jakarta Sans', sans-serif"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.2em"
        x="48"
        y="38.5"
      >
        BRANDING
      </text>
    </svg>
  );
}
