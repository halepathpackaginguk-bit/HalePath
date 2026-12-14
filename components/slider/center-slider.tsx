'use client';

import React, { useMemo, useRef } from "react";
import Slider from "react-slick";
import MaskingImage from "../masking-Image";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";

const CenterSlider = ({ data }: any) => {
  const sliderRef = useRef<Slider | null>(null);

  // console.log("CenterSlider Data:", data); // Debugging log

  const settings = useMemo(() => ({
    arrows: false,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 5,
    speed: 500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          infinite: false,
          dots: false,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          infinite: false,
          dots: false,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          infinite: false,
          dots: false,
        },
      },
    ],
  }), []);

  return (
    <div className="mt-10 overflow-x-hidden w-full relative">
      <Slider ref={sliderRef} {...settings} className="!w-full">
        {data?.map((item: any, idx: number) => (
          <MaskingImage key={idx} data={item} />
        ))}
      </Slider>
      <MobileSliderArrows
        onPrev={() => sliderRef.current?.slickPrev()}
        onNext={() => sliderRef.current?.slickNext()}
      />
    </div>
  );
};

export default CenterSlider;