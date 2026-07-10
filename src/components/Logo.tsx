import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({
  className = "w-12 h-12"
}: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Har Ghar Creation"
      className={`${className} object-contain`}
      draggable={false}
    />
  );
}