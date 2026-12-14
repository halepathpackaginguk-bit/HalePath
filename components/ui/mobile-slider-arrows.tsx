"use client";

import React from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

interface MobileSliderArrowsProps {
  onPrev: () => void;
  onNext: () => void;
}

/* Prev/Next arrows shown only on mobile (hidden at md and up). */
export function MobileSliderArrows({ onPrev, onNext }: MobileSliderArrowsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        className="absolute left-1 top-1/2 -translate-y-1/2 z-10 h-[40px] w-[40px] rounded-full bg-primary text-white flex items-center justify-center md:hidden"
      >
        <FaArrowLeftLong />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className="absolute right-1 top-1/2 -translate-y-1/2 z-10 h-[40px] w-[40px] rounded-full bg-primary text-white flex items-center justify-center md:hidden"
      >
        <FaArrowRightLong />
      </button>
    </>
  );
}
