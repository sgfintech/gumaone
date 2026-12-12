import React from "react";

/* The umbrella clip used by the older photo shapes. Kept independent of Framer Motion. */
export default function PayongClipDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <clipPath id="payong-clip" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.42 C0,0.19 0.224,0 0.5,0 C0.776,0 1,0.19 1,0.42 L1,1 Q0.875,0.95 0.75,1 Q0.625,0.95 0.5,1 Q0.375,0.95 0.25,1 Q0.125,0.95 0,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
