import React from 'react';

interface LogoProps {
  size?: number;
}

export default function Logo({ size = 32 }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 0 8px var(--primary-glow))' }}
    >
      <path 
        d="M50 5L15 25V75L50 95L85 75V25L50 5Z" 
        fill="url(#logo-gradient)" 
      />
      <path 
        d="M50 5L15 25V75L50 95V5Z" 
        fill="var(--primary)" 
        fillOpacity="0.8"
      />
      <path 
        d="M50 30L30 65H45L50 55L55 65H70L50 30Z" 
        fill="white"
      />
      <defs>
        <linearGradient id="logo-gradient" x1="15" y1="5" x2="85" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--primary-container)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
