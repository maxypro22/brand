"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import ProductCard from "./ProductCard";
import { ArrowLeft, ArrowRight } from "./icons";

const cardBreaks = {
  0: { slidesPerView: 1.3 },
  480: { slidesPerView: 2.2 },
  768: { slidesPerView: 3.2 },
  1024: { slidesPerView: 4.2 },
  1300: { slidesPerView: 5.4 },
};

export default function WatchCarousel({ items }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  return (
    <div className="relative">
      <button ref={prevRef} className="car-arrow prev" aria-label="Previous">
        <ArrowLeft />
      </button>
      <Swiper
        modules={[Navigation]}
        slidesPerView={1.3}
        spaceBetween={10}
        breakpoints={cardBreaks}
        onBeforeInit={(s) => {
          s.params.navigation.prevEl = prevRef.current;
          s.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{ prevEl: null, nextEl: null }}
      >
        {items.map((w, i) => (
          <SwiperSlide key={i}>
            <ProductCard w={w} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button ref={nextRef} className="car-arrow next" aria-label="Next">
        <ArrowRight />
      </button>
    </div>
  );
}
