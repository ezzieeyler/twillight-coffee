"use client";

import Image from "next/image";
import { menuImages } from "@/lib/content";
import { useLang } from "./LanguageProvider";

export default function BestMenu() {
  const { t } = useLang();

  return (
    <section id="menu-andalan" className="bg-night px-6 pb-24 pt-4">
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              {t.best.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl font-medium italic text-cream sm:text-6xl">
              {t.best.title}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-lavender md:text-right">{t.best.desc}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => (
            <li
              key={item.name}
              className="overflow-hidden rounded-xl border border-white/10 bg-night-2"
            >
              <div className="relative aspect-4/3">
                <Image
                  src={menuImages[i]}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  {String(i + 1).padStart(2, "0")} / {item.tag}
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium italic text-cream">{item.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-lavender">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
