"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import Reveal from "./Reveal";
import ProductCard from "./ProductCard";
import { featured } from "@/lib/data";
import { ArrowLeft, ArrowRight, Play } from "./icons";

const cardBreaks = {
  0: { slidesPerView: 1.3 },
  480: { slidesPerView: 2.2 },
  768: { slidesPerView: 3.2 },
  1024: { slidesPerView: 4.2 },
  1300: { slidesPerView: 5.4 },
};

export default function FeaturedInstagram() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const insta = Array.from({ length: 9 }, (_, i) => i);
  return (
    <>
      <section className="py-[clamp(56px,7vw,110px)] bg-surface2">
        <div className="container-x">
          <Reveal>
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
                {featured.map((w, i) => (
                  <SwiperSlide key={i}>
                    <ProductCard w={w} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <button ref={nextRef} className="car-arrow next" aria-label="Next">
                <ArrowRight />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-black text-white text-center py-[22px]">
        <h3 className="font-body font-semibold text-[clamp(18px,2vw,24px)] tracking-wide">
          Follow us on Instagram &nbsp;
          <a href="#" className="underline underline-offset-[3px]">@nmj.maison</a>
        </h3>
      </div>

      <div className="grid grid-flow-col auto-cols-[minmax(180px,1fr)] overflow-x-auto snap-x no-scrollbar">
        {insta.map((i) => {
          const play = [1, 2, 3, 5].includes(i);
          return (
            <div key={i} className="tile relative aspect-square snap-start overflow-hidden bg-[#111]">
              <img
                loading="lazy"
                src={`https://picsum.photos/seed/insta${i * 7 + 3}/400/400`}
                alt="Instagram post"
                className="w-full h-full object-cover"
              />
              {play && (
                <span className="absolute inset-0 m-auto w-[52px] h-[52px] rounded-full bg-white/85 grid place-items-center">
                  <Play className="w-5 h-5 ml-[3px] fill-[#111]" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
