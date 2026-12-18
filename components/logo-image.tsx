"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

interface LogoImageProps {
  src: string;
  size: number;
  className: string;
  fallback: ReactNode;
}

export function LogoImage({ src, size, className, fallback }: LogoImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src) return fallback;

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className={`${className} shrink-0 rounded-sm bg-ink/85 object-contain p-0.5`}
      unoptimized
      onError={() => setFailedSrc(src)}
    />
  );
}
