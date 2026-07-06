import Reveal from "./Reveal";
import WatchSVG from "./WatchSVG";
import { trio } from "@/lib/data";

export function LinkBand() {
  return (
    <div className="linkband bg-black text-white py-6">
      <div className="container-x flex justify-center gap-[clamp(40px,9vw,140px)] flex-wrap">
        {["Perfume", "Accessories", "Pen"].map((x) => (
          <a key={x} href="#" className="font-heading font-bold text-[clamp(20px,2.2vw,30px)] tracking-wide">
            {x}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ArabicTrio() {
  return (
    <section className="py-[clamp(56px,7vw,110px)] bg-surface2">
      <div className="container-x">
        <Reveal>
          <h2 className="font-ar text-center text-[clamp(34px,4.6vw,58px)] text-[#4a4a4a] leading-tight" dir="rtl">
            ساعة لك وساعة للمدام
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-center font-heading text-[clamp(20px,2.3vw,28px)] mt-2.5 mb-12 tracking-wide">
            <span className="text-teal">12</span> <span className="text-muted">Diamonds . </span>
            <span className="text-gold">Timeless</span> <span className="text-muted">for</span>{" "}
            <span className="text-teal">Him</span> <span className="text-muted">&amp;</span>{" "}
            <span className="text-gold">Her</span>
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[clamp(14px,4vw,50px)] gap-y-10 max-w-[1200px] mx-auto">
          {trio.map((w, i) => (
            <div key={i} className="pcard text-center">
              <div className="h-[170px] sm:h-[210px] grid place-items-center">
                <WatchSVG dial={w.dial} k={w.k} className="h-full" />
              </div>
              <div className="font-heading text-[16px] sm:text-[19px] font-medium mt-4 text-ink">{w.name}</div>
              <div className="text-[14px] sm:text-[15px] text-muted mt-1.5">AED {w.price}</div>
              <button className="btn-dark mt-4">Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
