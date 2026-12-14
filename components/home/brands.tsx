
"use client";

import Image from "next/image";
import Slider from "react-slick";
import { useRef } from "react";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";

const brands = [
  "/images/brands/11.svg",
  "/images/brands/6.svg",
  "/images/brands/12.svg",
  "/images/brands/8.svg",
  "/images/brands/7.svg",
  "/images/brands/9.svg",
  "/images/brands/13.svg",
  "/images/brands/14.svg",
  "/images/brands/10.svg",
];

const mobileSettings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: false,
  autoplaySpeed: 2500,
  pauseOnHover: true,
  swipeToSlide: true,
};

function Brands() {
  const sliderRef = useRef<Slider | null>(null);

  return (
    <section className="pb-12 md:px-4 px-4">
      <div className="hale_container md:p-8 p-0">
        <h3 className="h2">
          Custom Cards & Decks USA — Printed for Brands & Sellers
        </h3>

        <p className="sm:text-lg text-sm font-normal text-txt_Clr text-center md:w-4/6 mx-auto">
          Whether you're selling playing cards on amazon, Etsy, tarot decks on
          Shopify, or flash card sets wholesale, we print these cards, boxes and
          compelete decks for you. Custom tuck boxes, rigid presentation cases,
          and printed card sleeves, all printed to your exact size and finish
          with direct factory prices.. Sync your packaging with your store in a
          few clicks.
        </p>

        {/* Desktop: Original layout */}
        <div className="hidden md:flex flex-wrap gap-7 justify-center mt-8">
          {brands.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={`Brand ${index + 1}`}
              width={200}
              height={101}
              className="object-contain object-center scale-90 hover:scale-105 transition-all ease-in-out duration-300"
            />
          ))}
        </div>

        {/* Mobile: Slick Slider */}
        <div className="md:hidden mt-8 brands_slider relative">
          <Slider ref={sliderRef} {...mobileSettings}>
            {brands.map((src, index) => (
              <div key={src} className="px-3">
                <div className="h-24 flex items-center justify-center">
                  <Image
                    src={src}
                    alt={`Brand ${index + 1}`}
                    width={200}
                    height={101}
                    className="object-contain object-center w-full h-full scale-90"
                  />
                </div>
              </div>
            ))}
          </Slider>
          <MobileSliderArrows
            onPrev={() => sliderRef.current?.slickPrev()}
            onNext={() => sliderRef.current?.slickNext()}
          />
        </div>
      </div>
    </section>
  );
}

export default Brands;
