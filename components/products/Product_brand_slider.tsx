"use client";
import Image from "next/image";
import { useRef } from "react";
import Slider from "react-slick";
import { useInertSlickClones } from "@/lib/useInertSlickClones";
import { MobileSliderArrows } from "@/components/ui/mobile-slider-arrows";
import ProductSlider from "../home/productSlider";

const brands = Array.from({ length: 19 }, (_, i) => i + 1);

export default function Product_brand_slider() {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const sliderRef = useRef<Slider | null>(null);

    useInertSlickClones(containerRef);

    const settings = {
        slidesToShow: 10,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 5000,
        cssEase: 'linear',
        dots: false,
        infinite: true,
        pauseOnHover: true,
        pauseOnFocus: false,
        draggable: true,
        swipe: true,
        adaptiveHeight: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 8,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 2,
                    arrows: true,
                    autoplay: false,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: true,
                    autoplay: false,
                },
            },
        ],
    };
    return (
        <>
        <section className="pt-16 -pb-12 bg-[#f5f5f5] md:block hidden">
            <div className="w-full px-4 relative" ref={containerRef}>
                <div className="text-center mb-8">
                    <span className="text-secondary font-semibold text-base uppercase tracking-wider">Trusted Brands</span>
                    <p className="md:text-4xl text-2xl font-bold text-coff_black capitalize mt-1">Our Custom Packaging Trusted by 50,000+ awesome brands</p>
                </div>
                <Slider ref={sliderRef} {...settings} className="!w-full">
                    {brands.map((brand) => (
                        <div key={brand} className="px-4">
                            <div className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                                <Image
                                    src={`/images/brands/${brand}.jpg`}
                                    alt="brandlogo"
                                    width={90}
                                    height={60}
                                    sizes="90px"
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
        </section>

        
        </>
    )
}
