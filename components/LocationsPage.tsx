"use client";

import { useEffect, useState } from "react";
import { branches, formatHour, isOpenNow, locationText } from "@/lib/locations";
import { useLang } from "./LanguageProvider";

export default function LocationsPage() {
  const { lang } = useLang();
  const text = locationText[lang];
  const [active, setActive] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const current = branches[active];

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

        <div className="mt-14 grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          {/* Peta: di HP tampil di atas daftar, di desktop di sisi kanan */}
          <div className="lg:order-2">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-night-2 lg:sticky lg:top-24">
              <iframe
                key={current.id}
                title={`${text.mapTitle}: ${current.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(current.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-4/3 w-full border-0 lg:aspect-5/4"
              />
            </div>
          </div>

          <ul aria-label={text.list} className="space-y-3 lg:order-1">
            {branches.map((b, i) => {
              const selected = i === active;
              const open = now ? isOpenNow(b.hours, now) : null;
              const panelId = `cabang-${b.id}`;

              return (
                <li key={b.id}>
                  <div
                    className={`rounded-xl border transition-colors ${
                      selected
                        ? "border-gold/50 bg-night-2"
                        : "border-white/10 bg-night-2/60 hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={selected}
                      aria-controls={panelId}
                      onClick={() => setActive(i)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span>
                        <span className="block font-display text-2xl font-medium italic text-cream">{b.name}</span>
                        <span className="mt-0.5 block text-xs text-lavender">{b.area}</span>
                      </span>
                      {open !== null && (
                        <span
                          className={`flex shrink-0 items-center gap-2 text-xs font-medium ${
                            open ? "text-gold" : "text-lavender"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${open ? "bg-gold" : "bg-lavender/50"}`}
                          />
                          {open ? text.open : text.closed}
                        </span>
                      )}
                    </button>

                    {selected && (
                      <div id={panelId} className="space-y-5 border-t border-white/10 px-5 pb-5 pt-5">
                        <dl className="space-y-4 text-sm">
                          <div>
                            <dt className="text-xs text-lavender">{text.address}</dt>
                            <dd className="mt-1 leading-relaxed text-cream">{b.address}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-lavender">{text.hours}</dt>
                            <dd className="mt-1 space-y-0.5 text-cream">
                              <p>
                                {text.weekday}: {formatHour(b.hours.weekday[0], lang)} –{" "}
                                {formatHour(b.hours.weekday[1], lang)}
                              </p>
                              <p>
                                {text.weekend}: {formatHour(b.hours.weekend[0], lang)} –{" "}
                                {formatHour(b.hours.weekend[1], lang)}
                              </p>
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-lavender">{text.phone}</dt>
                            <dd className="mt-1">
                              <a
                                href={`tel:+${b.whatsapp}`}
                                className="text-cream underline decoration-white/20 underline-offset-4 hover:text-gold"
                              >
                                {b.phone}
                              </a>
                            </dd>
                          </div>
                        </dl>

                        <div className="flex flex-wrap gap-2">
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-night transition-opacity hover:opacity-90"
                          >
                            {text.directions}
                          </a>
                          <a
                            href={`https://wa.me/${b.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
                          >
                            {text.whatsapp}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}