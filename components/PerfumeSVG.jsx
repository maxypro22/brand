import { buildPerfume } from "@/lib/svg";

export default function PerfumeSVG({ product, className = "" }) {
  return (
    <svg
      viewBox="0 0 200 300"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: buildPerfume(product) }}
    />
  );
}
