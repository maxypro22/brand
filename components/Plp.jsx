import Link from "next/link";
import WatchSVG from "./WatchSVG";
import PerfumeSVG from "./PerfumeSVG";
import PriceRange from "./PriceRange";
import { sideCategories } from "@/lib/data";
import { Chevron } from "./icons";

export default function Plp({ title, count, priceMin, priceMax, step = 10, items, kind }) {
  return (
    <div className="max-w-[1600px] mx-auto px-[clamp(18px,3vw,40px)] pt-[26px] pb-20">
      {/* breadcrumb */}
      <div className="flex items-center gap-2.5 text-sm mt-1.5 mb-[26px]">
        <Link href="/">Home</Link>
        <span className="text-faint">&rsaquo;</span>
        <span className="text-muted">{title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-[clamp(20px,3vw,48px)] items-start">
        {/* sidebar */}
        <aside className="lg:sticky lg:top-[110px]">
          <h3 className="text-[22px] text-link mb-[18px]">Browse by</h3>
          <ul className="mb-[38px] max-sm:columns-2">
            {sideCategories.map((c) => {
              const href = c === "Men Watches" ? "/men-watches" : c === "Perfumes" ? "/perfumes" : "#";
              const active = c === title;
              return (
                <li key={c}>
                  <Link
                    href={href}
                    className={`block text-[15px] py-2 transition-all hover:text-black hover:pl-[5px] ${
                      active ? "text-black font-medium" : ""
                    }`}
                  >
                    {c}
                  </Link>
                </li>
              );
            })}
          </ul>
          <h3 className="text-[22px] text-link mb-[18px]">Filter by</h3>
          <PriceRange min={priceMin} max={priceMax} step={step} />
        </aside>

        {/* main */}
        <main>
          <div className="flex justify-between items-center mb-[26px]">
            <div className="text-sm text-link">{count} products</div>
            <div className="flex items-center gap-2 text-sm cursor-pointer">
              Sort by: Recommended
              <Chevron className="w-3 h-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[clamp(18px,2vw,30px)]">
            {items.map((p, i) => (
              <article key={i} className="card text-center">
                <div className="card-media relative aspect-[1/1.05] grid place-items-center overflow-hidden bg-white">
                  {kind === "perfume" ? (
                    <PerfumeSVG product={p} className="h-[82%]" />
                  ) : (
                    <WatchSVG dial={p.dial} k={p.k} className="h-[80%]" />
                  )}
                  <div className="quick">Quick View</div>
                </div>
                <div className="card-name font-heading text-[18px] font-medium mt-4">{p.name}</div>
                <div className="text-[15px] text-muted mt-2">AED {p.price}</div>
                <button className="btn-dark mt-4">Add to Cart</button>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
