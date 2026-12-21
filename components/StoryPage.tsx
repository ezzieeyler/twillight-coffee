"use client";

import { storyText } from "@/lib/story";
import { useLang } from "./LanguageProvider";

const stars = [
  "radial-gradient(1.5px 1.5px at 14% 22%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 31% 12%, #fbf4e6, transparent)",
  "radial-gradient(1.5px 1.5px at 58% 26%, #f0c978, transparent)",
  "radial-gradient(1px 1px at 78% 15%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 88% 38%, #fbf4e6, transparent)",
  "radial-gradient(1.5px 1.5px at 22% 48%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 68% 52%, #f0c978, transparent)",
  "radial-gradient(1px 1px at 42% 40%, #fbf4e6, transparent)",
].join(",");

function Panel({ kind }: { kind: "origin" | "beans" | "values" }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-5/4 overflow-hidden rounded-xl border border-white/10 bg-linear-to-b from-night-2 to-[#2a1f4a]"
    >
      <div className="absolute inset-0" style={{ backgroundImage: stars }} />
      {kind === "origin" && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_105%,rgba(240,201,120,0.4),transparent_60%)]" />
          <svg viewBox="0 0 24 24" className="absolute left-1/2 top-[38%] h-20 w-20 -translate-x-1/2 text-gold">
            <path
              fill="currentColor"
              d="M12 0c.8 7.2 4.8 11.2 12 12-7.2.8-11.2 4.8-12 12-.8-7.2-4.8-11.2-12-12C7.2 11.2 11.2 7.2 12 0Z"
            />
          </svg>
        </>
      )}
      {kind === "beans" && (
        <svg viewBox="0 0 200 200" className="absolute inset-0 m-auto h-3/4 w-3/4 text-gold" fill="none">
          <ellipse cx="100" cy="100" rx="50" ry="74" transform="rotate(28 100 100)" stroke="currentColor" strokeWidth="2" />
          <path d="M72 44c34 38 14 78 50 112" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {kind === "values" && (
        <svg viewBox="0 0 200 200" className="absolute inset-0 m-auto h-3/4 w-3/4 text-gold" fill="none">
          <path
            d="M120 30A70 70 0 1 0 170 150A56 56 0 0 1 120 30Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </svg>
      )}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function StoryPage() {
  const { lang } = useLang();
  const text = storyText[lang];

  return (
    <article className="min-h-svh bg-night px-6 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-2xl">
          <Eyebrow>{text.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-display text-5xl font-medium italic leading-[1.1] text-cream sm:text-6xl">
            {text.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-lavender">{text.intro}</p>
        </header>

        <div className="mt-20 space-y-24">
          {text.sections.map((s, i) => (
            <section key={s.key} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <Panel kind={s.key} />
              </div>
              <div>
                <Eyebrow>{s.label}</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-medium italic leading-tight text-cream sm:text-5xl">
                  {s.heading}
                </h2>
                <p className="mt-5 max-w-md text-base leading-8 text-lavender">{s.body}</p>
              </div>
            </section>
          ))}

          <section className="border-t border-white/10 pt-16">
            <div className="grid items-start gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
              <div>
                <Eyebrow>{text.values.label}</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-medium italic leading-tight text-cream sm:text-5xl">
                  {text.values.heading}
                </h2>
                <div className="mt-8 hidden md:block">
                  <Panel kind="values" />
                </div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                {text.values.list.map((v) => (
                  <li key={v.title} className="rounded-xl border border-white/10 bg-night-2 p-6">
                    <h3 className="font-display text-2xl font-medium italic text-gold">{v.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-lavender">{v.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}