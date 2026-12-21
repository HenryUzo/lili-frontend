import React from "react";
import hat from "../../assests/images/santa-hat-flipped.webp";

export default function ChristmasHat({ footer = false }: { footer?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={footer ? "0 0 135 29" : "0 0 83 69"}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <g transform={footer ? "scale(0.415)" : undefined}>
        <image href={hat} x="-8" y="-35" width="63" height="48.46" transform="rotate(-10 25 3)" />
      </g>
    </svg>
  );
}
