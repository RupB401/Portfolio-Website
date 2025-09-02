import React from "react";
import "./NightValleyBackground.css";

const NightValleyBackground = () => (
  <div className="night-valley-bg">
    <svg width="100vw" height="100vh" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="night-valley-svg">
      {/* Night sky gradient */}
      <defs>
        <radialGradient id="skyGradient" cx="50%" cy="30%" r="80%" fx="50%" fy="30%">
          <stop offset="0%" stopColor="#232946" />
          <stop offset="100%" stopColor="#121629" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="1440" height="800" fill="url(#skyGradient)" />
      {/* Stars */}
      {[...Array(60)].map((_, i) => (
        <circle key={i} cx={Math.random() * 1440} cy={Math.random() * 400} r={Math.random() * 2 + 1} fill="#fff" opacity={Math.random() * 0.7 + 0.3} />
      ))}
      {/* Valley silhouette */}
      <path d="M0,600 Q400,700 800,600 Q1200,500 1440,700 L1440,800 L0,800 Z" fill="#1a2332" />
      {/* Trees */}
      {[...Array(8)].map((_, i) => (
        <g key={i}>
          <rect x={120 + i * 160} y={540} width="12" height="60" fill="#263a29" />
          <ellipse cx={126 + i * 160} cy={540} rx="32" ry="40" fill="#2e4a32" />
        </g>
      ))}
      {/* Illuminated flowers */}
      {[...Array(12)].map((_, i) => (
        <g key={i}>
          <circle cx={200 + i * 100} cy={750 - (i % 2) * 20} r="8" fill="#e0aaff" filter="url(#glow)" />
          <ellipse cx={200 + i * 100} cy={750 - (i % 2) * 20} rx="4" ry="12" fill="#fff" opacity="0.3" />
        </g>
      ))}
    </svg>
  </div>
);

export default NightValleyBackground;
