"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import Reveal from "./Reveal";
import { ArrowLeft, ArrowRight } from "./icons";

export default function Accessories() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const cols = Array.from({ length: 9 }, (_, i) => i);
  return (
    <section className="py-[clamp(30px,4vw,60px)] bg-surface2">
      <div className="relative w-full max-w-wide mx-auto px-[clamp(18px,3vw,40px)]">
        <button ref={prevRef} className="car-arrow prev" aria-label="Previous">
          <ArrowLeft />
        </button>
        <button ref={nextRef} className="car-arrow next" aria-label="Next">
          <ArrowRight />
        </button>
        <Reveal>
          <Swiper
            modules={[Navigation]}
            slidesPerView={2.2}
            spaceBetween={10}
            breakpoints={{ 768: { slidesPerView: 4.2 }, 1100: { slidesPerView: 6.2 }, 1400: { slidesPerView: 7.5 } }}
            onBeforeInit={(s) => {
              s.params.navigation.prevEl = prevRef.current;
              s.params.navigation.nextEl = nextRef.current;
            }}
            navigation={{ prevEl: null, nextEl: null }}
          >
            {cols.map((i) => {
              const dark = i >= 3;
              const g1 = 500 + i * 2;
              const g2 = 700 + i * 2;
              return (
                <SwiperSlide key={i}>
                  <div className="grid grid-rows-2 gap-2.5">
                    {[g1, g2].map((g) => (
                      <div key={g} className="tile relative overflow-hidden aspect-square bg-[#eee]">
                        <img
                          loading="lazy"
                          src={`https://picsum.photos/seed/acc${g}/400/400${dark ? "" : "?grayscale"}`}
                          alt="Accessory"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
