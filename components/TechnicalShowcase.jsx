"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import WatchSVG from "./WatchSVG";
import { galData } from "@/lib/data";

export default function TechnicalShowcase() {
  const [idx, setIdx] = useState(2);
  return (
    <section className="bg-[#fafafa] py-[clamp(40px,5vw,80px)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_.95fr_1.25fr] gap-[clamp(16px,3vw,40px)] items-center max-w-[1600px] mx-auto px-[clamp(18px,3vw,40px)]">
        {/* left — smoke watch */}
        <Reveal className="smoke relative grid place-items-center min-h-[360px] lg:min-h-[440px]">
          <WatchSVG dial="#3fb4c6" k="sm" className="relative z-[2] h-[360px] lg:h-[400px]" />
        </Reveal>

        {/* center — spec + new collection */}
        <Reveal delay={80} className="flex flex-col items-center gap-[22px]">
          <div className="relative w-full max-w-[280px]">
            <WatchSVG dial="#d8d8d8" plain k="spec" className="w-full" />
            <span className="spec__label entry">Entry</span>
            <span className="spec__label crown">Crown</span>
            <span className="spec__label brushed">Vertical Brushed</span>
          </div>
          <div className="text-center">
            <div className="font-heading text-[26px]">
              <span className="font-bold">New</span> <span className="text-muted">Collection</span>
            </div>
            <a className="btn-outline mt-3 px-[30px] py-[9px]" href="#">Discover All</a>
          </div>
        </Reveal>

        {/* right — gallery */}
        <Reveal delay={160} className="grid grid-cols-[70px_1fr] gap-4 items-center">
          <div className="flex flex-col gap-3">
            {galData.map((g, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`gal-thumb w-16 h-16 bg-white border border-line grid place-items-center ${i === idx ? "active" : ""}`}
                aria-label={`View ${i + 1}`}
              >
                <WatchSVG dial={g.dial} plain k={g.k} className="h-[50px]" />
              </button>
            ))}
          </div>
          <div className="relative bg-[#c9c9c9] aspect-square grid place-items-center overflow-hidden">
            <button
              onClick={() => setIdx((idx - 1 + galData.length) % galData.length)}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center text-[26px] text-[#333] hover:text-black z-10"
              aria-label="Previous"
            >
              ‹
            </button>
            <WatchSVG dial={galData[idx].dial} k={galData[idx].k} className="h-[78%]" />
            <button
              onClick={() => setIdx((idx + 1) % galData.length)}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center text-[26px] text-[#333] hover:text-black z-10"
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
