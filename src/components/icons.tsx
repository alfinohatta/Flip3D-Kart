import type { SVGProps } from "react";

export function Flip3DKartLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 20"
      aria-label="Flip3D Kart Logo"
      {...props}
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 0.5 }} />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="15"
        fontFamily="Inter, sans-serif"
        fontSize="16"
        fontWeight="bold"
        fill="url(#grad1)"
      >
        Flip3D
      </text>
      <text
        x="58"
        y="15"
        fontFamily="Inter, sans-serif"
        fontSize="16"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
      >
        Kart
      </text>
    </svg>
  );
}
