import React from "react";

export default function GccLogo({
  color = "#00479E",
  width = 122,
  height = 36,
  className = "",
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 122 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GCC"
      role="img"
    >
      {/* Italicized Geometric G */}
      <path
        d="M21.2 5H12.2C6.8 5 3.1 8.4 2.1 13.8L1 19.6C0 25 3.4 29 8.8 29H21.4L24 15.6H13.4L12.5 20.4H17.3L16.5 24.4H10.4C7.7 24.4 6.2 22.7 6.8 19.8L7.8 14.4C8.4 11.4 10.5 9.6 13.4 9.6H23.2L24.1 5H21.2Z"
        fill={color}
      />
      {/* Italicized Geometric C */}
      <path
        d="M37.4 5H50.2L49.3 9.6H38.5C35.6 9.6 33.5 11.4 32.9 14.4L31.9 19.8C31.3 22.7 32.8 24.4 35.5 24.4H46.5L45.6 29H33.9C28.5 29 25.1 25 26.1 19.6L27.2 13.8C28.2 8.4 32 5 37.4 5Z"
        fill={color}
      />
      {/* Italicized Geometric C */}
      <path
        d="M62.4 5H75.2L74.3 9.6H63.5C60.6 9.6 58.5 11.4 57.9 14.4L56.9 19.8C56.3 22.7 57.8 24.4 60.5 24.4H71.5L70.6 29H58.9C53.5 29 50.1 25 51.1 19.6L52.2 13.8C53.2 8.4 57 5 62.4 5Z"
        fill={color}
      />
      {/* Trailing Halftone Pixel Speed Motif matching official GCC logo */}
      <rect x="74" y="25" width="4.4" height="4.4" fill={color} />
      <rect x="80" y="22" width="4" height="4" fill={color} fillOpacity="0.92" />
      <rect x="80" y="27.2" width="4" height="4" fill={color} fillOpacity="0.92" />
      <rect x="85.8" y="24.6" width="3.5" height="3.5" fill={color} fillOpacity="0.82" />
      <rect x="91" y="22.2" width="3.1" height="3.1" fill={color} fillOpacity="0.72" />
      <rect x="91" y="27" width="3.1" height="3.1" fill={color} fillOpacity="0.72" />
      <rect x="95.8" y="24.6" width="2.6" height="2.6" fill={color} fillOpacity="0.56" />
      <rect x="100" y="26.8" width="2.3" height="2.3" fill={color} fillOpacity="0.42" />
      <rect x="104" y="24.8" width="2" height="2" fill={color} fillOpacity="0.28" />
    </svg>
  );
}
