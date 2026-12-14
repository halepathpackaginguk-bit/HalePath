"use client";
import Slider from "react-slick";
import Link from "next/link";
import React, { useRef } from "react";

import MaskingImage from "../masking-Image";
import { useInertSlickClones } from "@/lib/useInertSlickClones";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";

export default function ProductSlider({ title, link, desc, productsRes }: any) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<Slider | null>(null);

  useInertSlickClones(containerRef);

  return (
    <section className="py-12">
      <div className="hale_container flex flex-col justify-center items-center">
        {title && (
          <p className="sub_title">
            <span> Our Products </span>
            <span className="sub_title_line"></span>
          </p>
        )}
        {title && <h3 className="h2">{title}</h3>}
        {desc && <p className="sm:text-lg text-sm font-normal text-txt_Clr text-center md:w-5/6 mx-auto">{desc}</p>}
      </div>
      <div className="slider-container relative" ref={containerRef}>
        <Slider ref={sliderRef} {...settings}>
          {productsRes?.map((item: any, idx: number) => {
            return <MaskingImage key={idx} data={item} />;
          })}
        </Slider>
        <MobileSliderArrows
          onPrev={() => sliderRef.current?.slickPrev()}
          onNext={() => sliderRef.current?.slickNext()}
        />
      </div>
      {title && (
        <Link
          href={link}
          className="btn_secondry flex items-center gap-2 sm:mt-12 mt-6 w-fit mx-auto"
        >
          See All {title}
        </Link>
      )}
    </section>
  );
}

const settings = {
  dots: false,
  arrows: false,
  className: "center",
  // centerMode: true,
  infinite: true,
  // centerPadding: "60px",
  slidesToShow: 5,
  autoplay: true,
  speed: 12000,
  cssEase: "linear",
  pauseOnHover: true,
  swipeToSlide: true,
  draggable: true,

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
