"use client";


import { useRef } from "react";
import { FaStar } from "react-icons/fa";
import Slider, { Settings } from "react-slick";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";

interface Testimonial {
  title: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    } | null;
  } | null;
  content: string;
  testimonialsInfo: {
    address: string;
    rating: number;
    incentivized: boolean;
    customerType: string;
  };
}
interface TestimonialsProps {
  testimonialsRes: Testimonial[];
}

const Testimonials = ({ testimonialsRes }: TestimonialsProps) => {
  const sliderRef = useRef<Slider | null>(null);

  const settings: Settings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    infinite: true,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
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

  return (
    <section className="bg-[#F8F5F0] py-16">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-secondary text-sm font-semibold uppercase tracking-[4px]">
              Loved by 500+ brands worldwide
            </span>

            <p className="text-coff_black mt-2 text-4xl font-bold">
              Customer Stories
            </p>
          </div>

          <a
            href="/customer-stories"
            className="border-secondary text-secondary hover:bg-secondary hover:text-white inline-flex w-fit rounded-full border px-7 py-3 font-medium transition-all duration-300"
          >
            View All Stories
          </a>
        </div>

        {/* Testimonials Slider */}
        <div className="testi-slider relative">
          <Slider ref={sliderRef} {...settings}>
            {testimonialsRes?.map((testimonial, index) => (
              <article key={`${testimonial.title}-${index}`} className="px-2">
                <div className="group overflow-hidden bg-white shadow-sm transition-all duration-300 hover:shadow-xl">

                  {/* Quote */}
                  <div className="flex h-80 items-center justify-center overflow-hidden bg-[#F1EDE7]">
                    <img
                      src={testimonial.featuredImage?.node?.sourceUrl || "/images/default.jpg"}
                      alt={testimonial.featuredImage?.node?.altText || "feature"}
                      className="h-[300px] w-[300px] object-contain"
                    />
                  </div>

                  <div className="p-6">

                    {/* Rating */}
                    <ul className="flex gap-1 items-center text-sm">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <li
                          key={starIndex}
                          className={
                            starIndex < testimonial.testimonialsInfo.rating
                              ? "text-[#FFAE00]"
                              : "text-gray-300"
                          }
                        >
                          <FaStar />
                        </li>
                      ))}
                    </ul>

                    {/* Customer */}
                    <p className="text-lg font-semibold text-coff_black mb-3 group-hover:text-secondary transition">
                      {testimonial.title}
                    </p>
                    {/* Review */}
                    <div
                      className="text-gray-600 leading-7 mb-6"
                      dangerouslySetInnerHTML={{
                        __html: testimonial.content,
                      }}
                    />
                  </div>
                </div>
              </article>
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
};

export default Testimonials;