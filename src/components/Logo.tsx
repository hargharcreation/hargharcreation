import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

export default function Logo({ className = "w-10 h-10", color = "#2b76b9" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer G Circle */}
      <path
        d="M 166,48 A 82,82 0 1,0 182,108 L 138,108"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left serif column of H */}
      <path
        d="M 50,55 H 80 Q 70,55 70,68 V 142 Q 70,155 80,155 H 50 Q 60,155 60,142 V 68 Q 60,55 50,55 Z"
        fill={color}
      />
      {/* Right serif column of H */}
      <path
        d="M 120,55 H 150 Q 140,55 140,68 V 142 Q 140,155 150,155 H 120 Q 130,155 130,142 V 68 Q 130,55 120,55 Z"
        fill={color}
      />
      {/* House Roof / Gable */}
      <path
        d="M 54,115 L 100,74 L 146,115"
        stroke={color}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* House Base / H Crossbar */}
      <path
        d="M 65,116 H 135"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Window panes */}
      <rect x="91" y="88" width="7" height="7" fill={color} rx="1" />
      <rect x="102" y="88" width="7" height="7" fill={color} rx="1" />
      <rect x="91" y="99" width="7" height="7" fill={color} rx="1" />
      <rect x="102" y="99" width="7" height="7" fill={color} rx="1" />
      {/* Serif R text */}
      <text
        x="146"
        y="93"
        fill={color}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="34"
        fontWeight="bold"
      >
        R
      </text>
    </svg>
  );
}
