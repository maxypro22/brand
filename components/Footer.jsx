import Link from "next/link";

const shop = [
  ["Watches", "/men-watches"],
  ["Perfume", "/perfumes"],
  ["Accessories", "#"],
  ["Pen", "#"],
  ["Limited Edition", "#"],
];
const company = [
  ["The Maison", "#"],
  ["Blog", "#"],
  ["Stores", "#"],
  ["Contact", "#"],
  ["FAQ", "#"],
];

function Social({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="w-11 h-11 rounded-full border border-white/20 grid place-items-center text-white/80 transition-colors duration-300 hover:bg-white hover:text-black"
    >
      {children}
    </a>
  );
}

function LinkColumn({ heading, items }) {
  return (
    <div>
      <h4 className="text-white text-sm font-medium tracking-[2px] uppercase mb-4 pb-2 border-b-2 border-gold inline-block">
        {heading}
      </h4>
      <ul>
        {items.map(([label, href]) => (
          <li key={label} className="mb-3 text-sm font-light">
            <Link href={href} className="text-[#bdbdbd] transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black text-[#cfcfcf] pt-16 pb-8">
      {/* brand — centered */}
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="font-heading font-bold text-[34px] tracking-[6px] text-white">NMJ</div>
        <p className="text-sm mt-5 leading-[1.9] text-[#9a9a9a] max-w-[520px] mx-auto">
          Refined watches, signature fragrances and bold accessories — the NMJ signature, crafted to
          last a lifetime.
        </p>

        {/* socials */}
        <div className="flex justify-center gap-3.5 mt-7">
          <Social label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[18px] h-[18px]">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </Social>
          <Social label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
              <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9Z" />
            </svg>
          </Social>
          <Social label="YouTube">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
              <path d="M21.6 7.2s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16 4 12 4 12 4s-4 0-6.8.3c-.4 0-1.2.1-2 .9-.6.6-.8 2-.8 2S2 8.8 2 10.5v1.4c0 1.7.2 3.3.2 3.3s.2 1.4.8 2c.8.8 1.8.8 2.3.9 1.7.2 6.7.2 6.7.2s4 0 6.8-.3c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.3v-1.4c0-1.7-.2-3.3-.2-3.3ZM10 14.6V9.4l4.2 2.6-4.2 2.6Z" />
            </svg>
          </Social>
          <Social label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
              <path d="M16 3c.3 2 1.6 3.6 3.5 4v3c-1.3 0-2.5-.4-3.5-1v6.5A5.5 5.5 0 1 1 10.5 10v3a2.5 2.5 0 1 0 2.5 2.5V3H16Z" />
            </svg>
          </Social>
        </div>
      </div>

      {/* link columns — 2 in a row */}
      <div className="max-w-md mx-auto px-6 mt-14 grid grid-cols-2 gap-8">
        <LinkColumn heading="Shop" items={shop} />
        <LinkColumn heading="Company" items={company} />
      </div>

      {/* bottom bar */}
      <div className="max-w-3xl mx-auto px-6 mt-14 pt-6 border-t border-[#222] text-center text-[13px] text-[#7a7a7a]">
        <div>© 2026 NMJ. All rights reserved.</div>
        <div className="mt-1">Privacy Policy · Terms of Service</div>
      </div>
    </footer>
  );
}
