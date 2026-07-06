import WatchSVG from "./WatchSVG";

export default function ProductCard({ w }) {
  return (
    <div className="pcard text-center p-1.5">
      <div className="h-[300px] grid place-items-center mb-[22px]">
        <WatchSVG dial={w.dial} diamond={w.diamond} k={w.k} className="h-full" />
      </div>
      <div className="font-heading text-[19px] font-medium tracking-wide text-ink">{w.name}</div>
      {w.stock === false ? (
        <div className="text-sm text-muted mt-1.5">Out of stock</div>
      ) : (
        <div className="text-[15px] text-muted mt-1.5 tracking-wide">
          {w.old && <span className="line-through mr-2 text-faint">AED {w.old}</span>}
          AED {w.price}
        </div>
      )}
    </div>
  );
}
