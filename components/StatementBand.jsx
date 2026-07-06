import Reveal from "./Reveal";

export default function StatementBand({ children, center = false, rule = false }) {
  return (
    <div className="bg-black text-[#f2f2f2] py-[clamp(46px,6vw,90px)]">
      <Reveal
        className={`w-full max-w-container mx-auto px-[clamp(18px,4vw,48px)] text-[clamp(16px,1.5vw,20px)] font-light leading-[1.9] ${
          center ? "text-center" : ""
        }`}
      >
        {children}
        {rule && <span className="block w-16 h-px bg-[#666] mt-[26px]" />}
      </Reveal>
    </div>
  );
}
