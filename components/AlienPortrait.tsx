"use client";

import { useState } from "react";
import { Alien } from "@/lib/types";

// Deterministic color/shape based on alien name hash
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function AlienSVGPlaceholder({ alien }: { alien: Alien }) {
  const h = hashString(alien.id);
  
  const eyeVariant = h % 4;
  const bodyVariant = (h >> 4) % 3;
  const tentacleCount = 2 + (h % 4); // 2-5 tentacles

  const baseColors: Record<string, { primary: string; glow: string; bg: string }> = {
    green: { primary: "#4ade80", glow: "#166534", bg: "#052e16" },
    yellow: { primary: "#facc15", glow: "#854d0e", bg: "#1c1500" },
    red: { primary: "#f87171", glow: "#991b1b", bg: "#1c0000" },
  };
  const colors = baseColors[alien.difficulty];

  // Generate tentacle paths
  const tentacles = Array.from({ length: tentacleCount }, (_, i) => {
    const angle = (180 / (tentacleCount + 1)) * (i + 1);
    const rad = (angle * Math.PI) / 180;
    const spread = 30 + (h >> (i * 2)) % 20;
    const x1 = 50 + Math.sin(rad - Math.PI / 2) * spread;
    const y1 = 75 + Math.cos(rad - Math.PI / 2) * 15;
    const cpx = x1 + ((h >> i) % 20) - 10;
    const cpy = y1 + 15;
    const x2 = x1 + ((h >> (i + 3)) % 10) - 5;
    const y2 = y1 + 25;
    return `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;
  });

  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id={`glow-${alien.id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.primary} stopOpacity="0.3" />
          <stop offset="100%" stopColor={colors.bg} stopOpacity="0" />
        </radialGradient>
        <filter id={`blur-${alien.id}`}>
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      {/* Background glow */}
      <circle cx="50" cy="50" r="45" fill={`url(#glow-${alien.id})`} />

      {/* Tentacles */}
      {tentacles.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={colors.primary}
          strokeWidth="2"
          strokeOpacity="0.6"
          fill="none"
          strokeLinecap="round"
        />
      ))}

      {/* Body */}
      {bodyVariant === 0 && (
        <ellipse cx="50" cy="50" rx="20" ry="28" fill={colors.bg} stroke={colors.primary} strokeWidth="1.5" />
      )}
      {bodyVariant === 1 && (
        <path d="M 30 60 Q 50 25 70 60 Q 60 75 40 75 Z" fill={colors.bg} stroke={colors.primary} strokeWidth="1.5" />
      )}
      {bodyVariant === 2 && (
        <circle cx="50" cy="50" r="22" fill={colors.bg} stroke={colors.primary} strokeWidth="1.5" />
      )}

      {/* Eyes */}
      {eyeVariant === 0 && (
        <>
          <ellipse cx="43" cy="46" rx="5" ry="6" fill={colors.primary} fillOpacity="0.9" />
          <ellipse cx="57" cy="46" rx="5" ry="6" fill={colors.primary} fillOpacity="0.9" />
          <circle cx="44" cy="47" r="2" fill="#000" />
          <circle cx="58" cy="47" r="2" fill="#000" />
        </>
      )}
      {eyeVariant === 1 && (
        <>
          <circle cx="50" cy="44" r="8" fill={colors.primary} fillOpacity="0.8" />
          <circle cx="51" cy="44" r="4" fill="#000" />
          <circle cx="48" cy="42" r="1.5" fill="white" fillOpacity="0.7" />
        </>
      )}
      {eyeVariant === 2 && (
        <>
          <rect x="39" y="42" width="8" height="5" rx="1" fill={colors.primary} />
          <rect x="53" y="42" width="8" height="5" rx="1" fill={colors.primary} />
        </>
      )}
      {eyeVariant === 3 && (
        <>
          <circle cx="44" cy="45" r="6" fill={colors.glow} />
          <circle cx="56" cy="45" r="6" fill={colors.glow} />
          <circle cx="44" cy="45" r="4" fill={colors.primary} fillOpacity="0.9" />
          <circle cx="56" cy="45" r="4" fill={colors.primary} fillOpacity="0.9" />
        </>
      )}

      {/* Name initial */}
      <text
        x="50"
        y="67"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill={colors.primary}
        fillOpacity="0.8"
        fontFamily="monospace"
      >
        {alien.name[0]}
      </text>
    </svg>
  );
}

interface AlienPortraitProps {
  alien: Alien;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function AlienPortrait({ alien, size = "md", className = "" }: AlienPortraitProps) {
  const [imgError, setImgError] = useState(false);
  
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
  };

  const diffBg = {
    green: "bg-green-950",
    yellow: "bg-yellow-950",
    red: "bg-red-950",
  }[alien.difficulty];

  return (
    <div className={`${sizeClasses[size]} rounded-xl overflow-hidden ${diffBg} ${className} relative`}>
      {!imgError ? (
        <img
          src={`/aliens/${alien.id}.jpg`}
          alt={alien.name}
          className="w-full h-full object-cover object-top"
          onError={() => setImgError(true)}
        />
      ) : (
        <AlienSVGPlaceholder alien={alien} />
      )}
    </div>
  );
}
