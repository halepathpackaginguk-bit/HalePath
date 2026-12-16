import Image from "next/image";
import Link from "next/link";
import React from "react";

const Instagram = () => {
  return (
    <section className="bg-[#EAF6F9] pt-14 px-4">
      <p className="text-3xl sm:text-[43px] lg:leading-[50px] mt-5 font-semibold leading-normal text-center">
        <Link
          href="https://www.instagram.com/halepathpackaging.uk/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-secondary transition-colors"
        >
          Instagram Posts
        </Link>
      </p>

      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 justify-items-center gap-4">
        {insta.map((item, idx) => (
          <Link
            key={idx}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-square w-full max-w-[360px] items-center justify-center overflow-hidden bg-white/40"
          >
            <Image
              src={item.postImg}
              alt={item.alt || `Instagram Post ${idx + 1}`}
              width={360}
              height={360}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Instagram;

const insta = [
  {
    postImg: "/images/insta-uk-3.jpg",
    url: "https://www.instagram.com/halepathpackaging.uk/p/DfZThXMDRf2/",
    alt: "Custom gravity-feed retail dispenser boxes",
  },
  {
    postImg: "/images/insta-uk-2.jpg",
    url: "https://www.instagram.com/halepathpackaging.uk/p/DfZV2Qvja3c/",
    alt: "Precision-cut velvet foam packaging inserts",
  },
  {
    postImg: "/images/insta-uk-4.jpg",
    url: "https://www.instagram.com/halepathpackaging.uk/p/DfO5iWpiAb_/",
    alt: "Custom multi-tier rigid tower gift boxes",
  },
  {
    postImg: "/images/insta-uk-5.jpg",
    url: "https://www.instagram.com/halepathpackaging.uk/p/DfHEShIiBx8/",
    alt: "Custom double-door gatefold rigid boxes",
  },
  {
    postImg: "/images/insta-uk-6.jpg",
    url: "https://www.instagram.com/halepathpackaging.uk/p/DfZUpS8jbc1/",
    alt: "Custom gravity-feed counter display boxes",
  },
];