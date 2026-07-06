import Reveal from "./Reveal";
import WatchCarousel from "./WatchCarousel";
import { novelties } from "@/lib/data";

export default function Novelties() {
  return (
    <section className="py-[clamp(56px,7vw,110px)] bg-surface2">
      <div className="container-x">
        <div className="relative mb-12">
          <Reveal className="text-center">
            <div className="eyebrow">2026</div>
            <h2 className="sec-title">
              <span className="bold">OUR LATEST</span> <span className="grad-text">NOVELTIES</span>
            </h2>
          </Reveal>
          <div className="mt-6 flex justify-center md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
            <Reveal delay={80}>
              <a className="btn-outline" href="#">Discover New Collection</a>
            </Reveal>
          </div>
        </div>
        <Reveal>
          <WatchCarousel items={novelties} />
        </Reveal>
      </div>
    </section>
  );
}
