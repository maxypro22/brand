import Reveal from "./Reveal";
import WatchCarousel from "./WatchCarousel";
import { newcol } from "@/lib/data";

export default function NewCollection() {
  return (
    <section className="py-[clamp(56px,7vw,110px)] bg-surface2">
      <div className="container-x">
        <div className="relative mb-12">
          <Reveal className="text-center">
            <h2 className="sec-title">
              <span className="bold">New</span> <span className="light">Collection</span>
            </h2>
            <div className="text-center tracking-[6px] text-sm text-muted mt-2 lowercase">women 36 mm</div>
          </Reveal>
          <div className="mt-6 flex justify-center md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
            <Reveal delay={80}>
              <a className="btn-outline" href="#">Discover Collection</a>
            </Reveal>
          </div>
        </div>
        <Reveal>
          <WatchCarousel items={newcol} />
        </Reveal>
      </div>
    </section>
  );
}
