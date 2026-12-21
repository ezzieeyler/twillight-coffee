"use client";

import Image from "next/image";
import { useLang } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-night">
      <div className="absolute inset-y-0 left-0 w-full mask-[linear-gradient(to_right,black_40%,transparent_100%)] lg:w-[62%]">
        <Image
          src="/images/hero-coffee.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[25%_bottom]"
        />
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-night via-night/70 to-transparent lg:hidden" />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl items-end px-6 pb-20 pt-24 lg:items-center lg:justify-end lg:pb-0">
        <div className="max-w-xl lg:w-[44%]">
          <span className="block h-px w-12 bg-gold" aria-hidden="true" />
          <h1 className="mt-6 font-display text-5xl font-medium italic leading-[1.05] text-cream sm:text-6xl xl:text-7xl">
            {t.hero.before} <span className="text-gold">{t.hero.accent}</span>
          </h1>
          <p className="mt-5 text-base text-lavender sm:text-lg">{t.hero.sub}</p>
        </div>
      </div>
    </section>
  );
}
