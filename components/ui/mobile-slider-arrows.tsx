"use client";

import React from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

interface MobileSliderArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  mobileOnly?: boolean;
}

/* Prev/Next arrows for sliders. Visible on all screen sizes by default. */
export function MobileSliderArrows({
  onPrev,
  onNext,
  mobileOnly = false,
}: MobileSliderArrowsProps) {
  const visibility = mobileOnly ? "md:hidden" : "";

  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        className={`absolute left-1 top-1/2 -translate-y-1/2 z-10 h-[40px] w-[40px] rounded-full bg-primary text-white flex items-center justify-center ${visibility}`}
      >
        <FaArrowLeftLong />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className={`absolute right-1 top-1/2 -translate-y-1/2 z-10 h-[40px] w-[40px] rounded-full bg-primary text-white flex items-center justify-center ${visibility}`}
      >
        <FaArrowRightLong />
      </button>
    </>
  );
}
