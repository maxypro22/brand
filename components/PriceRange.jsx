"use client";
import { useState } from "react";

export default function PriceRange({ min, max, step = 10 }) {
  const [lo, setLo] = useState(min);
  const [hi, setHi] = useState(max);
  const fmt = (n) => "AED " + Number(n).toLocaleString("en-US");
  const pa = ((lo - min) / (max - min)) * 100;
  const pb = ((hi - min) / (max - min)) * 100;
  const onLo = (e) => setLo(Math.min(+e.target.value, hi - step));
  const onHi = (e) => setHi(Math.max(+e.target.value, lo + step));
  return (
    <div className="range pt-1.5">
      <div className="text-[15px] mb-1.5">Price</div>
      <div className="relative h-0.5 bg-[#d8d8d8] mt-[22px] mb-[14px]">
        <div className="absolute h-0.5 bg-[#222] top-0" style={{ left: `${pa}%`, width: `${pb - pa}%` }} />
        <input type="range" min={min} max={max} step={step} value={lo} onChange={onLo} aria-label="Minimum price" />
        <input type="range" min={min} max={max} step={step} value={hi} onChange={onHi} aria-label="Maximum price" />
      </div>
      <div className="flex justify-between text-sm">
        <span>{fmt(lo)}</span>
        <span>{fmt(hi)}</span>
      </div>
    </div>
  );
}
