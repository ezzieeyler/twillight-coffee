"use client";

import Image from "next/image";
import Link from "next/link";
import { promos, promoText } from "@/lib/promos";
import { useLang } from "./LanguageProvider";

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0c.8 7.2 4.8 11.2 12 12-7.2.8-11.2 4.8-12 12-.8-7.2-4.8-11.2-12-12C7.2 11.2 11.2 7.2 12 0Z"
      />
    </svg>
  );
}

export default function PromoPage() {
  const { lang } = useLang();
  const text = promoText[lang];

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));

  return (
    <section className="min-h-svh bg-night px-6 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-2xl">
          <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {text.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium italic leading-[1.1] text-cream sm:text-6xl">
            {text.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-lavender">{text.desc}</p>
        </header>

        {promos.length === 0 ? (
          <div
            role="status"
            className="relative mt-14 overflow-hidden rounded-xl border border-white/10 bg-linear-to-b from-night-2 to-[#2a1f4a] px-6 py-20 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(240,201,120,0.25),transparent_60%)]" />
            <div className="relative">
              <Star className="mx-auto h-12 w-12 text-gold" />
              <h2 className="mt-6 font-display text-4xl font-medium italic text-cream">{text.emptyTitle}</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-lavender">{text.emptyDesc}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                <Link
                  href="/menu"
                  className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-night transition-opacity hover:opacity-90"
                >
                  {text.viewMenu}
                </Link>
                <Link
                  href="/lokasi"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {text.findLocation}
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <ul aria-label={text.list} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promos.map((p) => (
              <li key={p.id} className="overflow-hidden rounded-xl border border-white/10 bg-night-2">
                <div className="relative aspect-4/3 bg-linear-to-b from-night-2 to-[#2a1f4a]">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <Star className="absolute inset-0 m-auto h-14 w-14 text-gold/80" />
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                    {p.tag ? `${p.tag[lang]} · ` : ""}
                    {formatDate(p.date)}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium italic text-cream">{p.title[lang]}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-lavender">{p.desc[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}