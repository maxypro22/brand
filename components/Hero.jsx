import Link from "next/link";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] overflow-hidden bg-[#050505]">
      {/* background video */}
      <div className="absolute inset-0 hero-kenburns">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* cinematic scrims + texture */}
      <div className="absolute inset-0 hero-scrim-top pointer-events-none" />
      <div className="absolute inset-0 hero-scrim-bottom pointer-events-none" />
      <div className="absolute inset-0 hero-vignette pointer-events-none" />
      <div className="absolute inset-0 hero-grain pointer-events-none" />

      {/* content */}
      <div className="relative z-[3] h-full flex flex-col items-center justify-center text-center text-white px-6">
        <span
          className="hero-rise font-body text-[12px] sm:text-[13px] tracking-[6px] uppercase text-white/70"
          style={{ animationDelay: "0.15s" }}
        >
          Maison NMJ · Fine Timepieces
        </span>

        <h1
          className="hero-rise font-heading font-medium leading-[1.05] mt-5 text-[clamp(38px,7vw,88px)]"
          style={{ animationDelay: "0.32s" }}
        >
          Timeless Precision,
          <br />
          <span className="italic font-normal text-white/90">Signed NMJ</span>
        </h1>

        <p
          className="hero-rise font-body font-light text-white/75 mt-6 max-w-[560px] text-[clamp(14px,1.5vw,17px)] leading-relaxed"
          style={{ animationDelay: "0.5s" }}
        >
          Refined watches, signature fragrances and bold accessories — engineered for those who
          measure life in moments, not minutes.
        </p>

        <div
          className="hero-rise flex flex-wrap items-center justify-center gap-4 mt-10"
          style={{ animationDelay: "0.68s" }}
        >
          <Link
            href="/men-watches"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-black text-sm tracking-wide transition-colors duration-300 hover:bg-white/85"
          >
            Discover Watches
          </Link>
          <Link
            href="/perfumes"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-white/50 text-white text-sm tracking-wide transition-colors duration-300 hover:bg-white hover:text-black"
          >
            Explore Perfume
          </Link>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-8 z-[3] flex flex-col items-center gap-2.5 text-white/70 text-[11px] tracking-[3px]">
        SCROLL
        <div className="mouse" />
      </div>
    </section>
  );
}
