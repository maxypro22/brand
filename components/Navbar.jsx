"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/data";
import { Chevron, Cart, User } from "./icons";

export default function Navbar({ overlay = false, active = "HOME" }) {
  const [solid, setSolid] = useState(!overlay);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const navClass = overlay ? `nav ${solid ? "solid" : ""}` : "nav static-solid";

  return (
    <>
      <header className={navClass}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-5 w-full max-w-wide mx-auto px-[clamp(18px,3vw,40px)]">
          {/* logo */}
          <Link href="/" className="flex items-center leading-none select-none justify-self-start text-white">
            <span className="font-heading font-bold text-[32px] tracking-[5px]">NMJ</span>
          </Link>

          {/* menu */}
          <nav className="justify-self-center hidden lg:block">
            <ul className="flex items-center gap-[clamp(18px,2.4vw,42px)]">
              {navLinks.map((l) => (
                <li key={l.label} className={`menu-item relative ${active === l.label ? "active" : ""}`}>
                  <Link href={l.href} className="menu-link inline-block text-white text-sm tracking-wide py-2">
                    {l.label}
                  </Link>
                  {l.sub && (
                    <div className="dropdown">
                      {l.sub.map((s) => (
                        <Link key={s} href={l.href}>{s}</Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* right cluster */}
          <div className="flex items-center gap-[22px] justify-self-end text-white">
            <div className="hidden lg:flex items-center gap-[7px] text-[13px] tracking-wide opacity-90 cursor-pointer">
              AED&nbsp;(AED)
              <Chevron className="w-[11px] h-[11px]" />
            </div>
            <button className="grid place-items-center w-[34px] h-[34px] transition-transform hover:-translate-y-0.5" aria-label="Cart">
              <Cart className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-[9px] text-sm cursor-pointer">
              <span className="w-[30px] h-[30px] rounded-full border border-current grid place-items-center">
                <User className="w-4 h-4" />
              </span>
              <span className="hidden lg:inline">Log In</span>
            </div>
            <button
              className="flex lg:hidden flex-col gap-[5px] w-[30px] h-6 justify-center"
              aria-label="Menu"
              onClick={() => setOpen(true)}
            >
              <span className="h-0.5 bg-white w-full" />
              <span className="h-0.5 bg-white w-full" />
              <span className="h-0.5 bg-white w-full" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="absolute top-7 right-7 text-3xl" aria-label="Close" onClick={() => setOpen(false)}>
          &times;
        </button>
        {navLinks.map((l) => (
          <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
