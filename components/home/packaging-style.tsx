'use client'
import React, { useRef } from "react";
import PackingBox from "./packingBox";
import Slider from "react-slick";
import MaskingImage from "../masking-Image";
import Link from "next/link";
import { useInertSlickClones } from "@/lib/useInertSlickClones";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";

function Packaging_Style({ data, title, link, subtitle }: any) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<Slider | null>(null);

  useInertSlickClones(containerRef);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    // centerPadding: "60px",
    slidesToShow: 5,
    cssEase: "linear",
    speed: 12000,
    pauseOnHover: true,
    swipeToSlide: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
          autoplay: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: false,
        },
      },
    ],
  };
  return (
    <section id="box-by-material" className="py-16">
      <div className="px-0 relative" ref={containerRef}>
        <div className="hale_container flex flex-col justify-center items-center">
          <h3 className="h2">
            {title}
          </h3>
          <p className="sm:text-lg text-sm font-normal text-txt_Clr text-center md:w-5/6 mx-auto">
            {subtitle}
          </p>
        </div>
        <Slider ref={sliderRef} {...settings}>
          {data?.map((item: any, i: number) => (
            <MaskingImage key={i} data={item} />
          ))}
        </Slider>
        <MobileSliderArrows
          onPrev={() => sliderRef.current?.slickPrev()}
          onNext={() => sliderRef.current?.slickNext()}
        />
      </div>
      <Link href={link} className="btn_secondry flex items-center gap-2 sm:mt-12 mt-6 w-fit mx-auto">
        See All {title}
      </Link>
    </section>
  );
}

export default Packaging_Style;
