"use client";

import { useLang } from "./LanguageProvider";

export default function Testimonials() {
  const { t } = useLang();
  const { eyebrow, title, list } = t.testimonials;

  return (
    <section id="testimoni" className="bg-night px-6 pb-24">
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
        <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-5xl font-medium italic text-cream sm:text-6xl">{title}</h2>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {list.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-xl border border-white/10 bg-night-2 p-6">
                <span
                  aria-hidden="true"
                  className="font-display text-6xl leading-none text-gold/80"
                >
                  “
                </span>
                <blockquote className="-mt-2 flex-1 font-display text-xl leading-relaxed text-cream">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-cream">{item.name}</p>
                  <p className="mt-0.5 text-xs text-lavender">{item.role}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}