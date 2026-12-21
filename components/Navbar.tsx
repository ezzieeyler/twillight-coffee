"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageProvider";
import { icons } from "@/lib/content";

function Logo() {
  console.log(icons.twilight);
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Twilight Coffee, beranda">
      <img src={icons.twilight} alt="" className=" sm:w-16 md:w-48 w-72" />
    </Link>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const { lang, t, toggle } = useLang();
  const pathname = usePathname();
  const [dropdown, setDropdown] = useState(false);
  const [mobile, setMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdown) return;
    const onPointer = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdown(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdown]);

  useEffect(() => {
    setDropdown(false);
    setMobile(false);
  }, [pathname]);

  const link = (href: string) =>
    `rounded-lg px-4 py-2 text-sm transition-colors hover:text-gold ${
      pathname === href ? "bg-white/[0.07] text-gold" : "text-cream"
    }`;

  const links = [
    { href: "/cerita-kami", label: t.nav.story },
    { href: "/lokasi", label: t.nav.locations },
    { href: "/promo-event", label: t.nav.promo },
  ];

  const sub = [
    { href: "/menu?kategori=minuman", label: t.nav.drinks },
    { href: "/menu?kategori=makanan", label: t.nav.food },
  ];

  const langButton = (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.nav.switchLang}
      className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-cream transition-colors hover:border-gold/60"
    >
      <span
        aria-hidden="true"
        className="h-4 w-4 rounded-full ring-1 ring-white/20"
        style={{
          background:
            lang === "id"
              ? "linear-gradient(#e11d2e 50%, #ffffff 50%)"
              : "linear-gradient(90deg, transparent 43%, #c8102e 43%, #c8102e 57%, transparent 57%), linear-gradient(transparent 43%, #c8102e 43%, #c8102e 57%, transparent 57%), #ffffff",
        }}
      />
      {lang.toUpperCase()}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6" aria-label="Navigasi utama">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          <Link href="/" className={link("/")}>
            {t.nav.home}
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdown}
              aria-haspopup="true"
              onClick={() => setDropdown((v) => !v)}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm transition-colors hover:text-gold ${
                pathname.startsWith("/menu") || dropdown ? "bg-white/[0.07] text-gold" : "text-cream"
              }`}
            >
              {t.nav.menu}
              <Chevron open={dropdown} />
            </button>
            {dropdown && (
              <ul className="absolute left-0 top-full mt-2 w-44 rounded-xl border border-white/15 bg-night-2 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                {sub.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={() => setDropdown(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-cream transition-colors hover:bg-white/[0.07] hover:text-gold"
                    >
                      {s.label}
                      <span aria-hidden="true">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {links.map((l) => (
            <Link key={l.href} href={l.href} className={link(l.href)}>
              {l.label}
            </Link>
          ))}

          <span className="mx-3 h-6 w-px bg-white/15" aria-hidden="true" />
          {langButton}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-cream lg:hidden"
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          aria-label={mobile ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setMobile((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path
              d={mobile ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </nav>

      {mobile && (
        <div id="mobile-menu" className="border-t border-white/10 bg-night px-6 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            <li>
              <Link href="/" className={`block ${link("/")}`}>
                {t.nav.home}
              </Link>
            </li>
            <li>
              <p className="px-4 pb-1 pt-3 text-xs text-lavender">{t.nav.menu}</p>
              <ul className="flex flex-col gap-1 pl-3">
                {sub.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={() => setMobile(false)}
                      className="block rounded-lg px-4 py-2 text-sm text-cream hover:text-gold"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`block ${link(l.href)}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 px-4">{langButton}</div>
        </div>
      )}
    </header>
  );
}
