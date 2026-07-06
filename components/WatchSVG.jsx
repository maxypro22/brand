import { buildWatch } from "@/lib/svg";

export default function WatchSVG({ dial = "#161616", diamond, plain, k = "", className = "", style }) {
  return (
    <svg
      viewBox="0 0 200 300"
      className={`watch-svg ${className}`}
      style={style}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: buildWatch(dial, { diamond, plain, k }) }}
    />
  );
}
