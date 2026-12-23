import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  tone?: "light" | "dark";
}

export function BrandLogo({ compact = false, tone = "dark" }: BrandLogoProps) {
  const titleColor = tone === "light" ? "text-[#f4ede2]" : "text-[#590d14]";
  const subColor = tone === "light" ? "text-[#d6bfa9]" : "text-[#73514c]";

  return (
    <div className="flex items-center gap-2.5 select-none sm:gap-3">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#b9977b] bg-[#f5ece6] shadow-sm sm:h-12 sm:w-12">
        <Image
          src="/images/sabhyata-logo.jpg"
          alt="Sabhyata Silver Jewels Logo"
          fill
          sizes="48px"
          className="object-cover object-center scale-105"
          priority
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-lg font-semibold tracking-[0.16em] sm:text-2xl ${titleColor}`}
          >
            SABHYATA
          </span>
          <span
            className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] sm:mt-1 sm:text-[10px] ${subColor}`}
          >
            Silver Jewels &bull; Est. 4th Gen
          </span>
        </div>
      )}
    </div>
  );
}
