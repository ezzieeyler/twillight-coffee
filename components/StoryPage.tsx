"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storyText } from "@/lib/story";
import { useLang } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const stars = [
  "radial-gradient(1.5px 1.5px at 14% 22%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 31% 12%, #fbf4e6, transparent)",
  "radial-gradient(1.5px 1.5px at 58% 26%, #f0c978, transparent)",
  "radial-gradient(1px 1px at 78% 15%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 88% 38%, #fbf4e6, transparent)",
  "radial-gradient(1.5px 1.5px at 22% 48%, #fbf4e6, transparent)",
  "radial-gradient(1px 1px at 68% 52%, #f0c978, transparent)",
  "radial-gradient(1px 1px at 42% 40%, #fbf4e6, transparent)",
];

function Panel({ kind }: { kind: "origin" | "beans" | "values" }) {
  return (
    <div
      aria-hidden="true"
      className="story-panel relative aspect-5/4 overflow-hidden rounded-xl border border-white/10 bg-linear-to-b from-night-2 to-[#2a1f4a]"
    >
      {stars.map((star, index) => (
        <div
          key={index}
          className="story-star absolute inset-0"
          style={{ backgroundImage: star }}
        />
      ))}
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

function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold ${className ?? ""}`}>
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function StoryPage() {
  const { lang } = useLang();
  const text = storyText[lang];
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(articleRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .fromTo(
          ".story-page-eyebrow",
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.5 },
        )
        .fromTo(
          ".story-page-title",
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0 },
          "-=0.2",
        )
        .fromTo(
          ".story-page-intro",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0 },
          "-=0.3",
        );

      const sections = gsap.utils.toArray<HTMLElement>(
        ".story-scroll-section",
        articleRef.current,
      );

      sections.forEach((section) => {
        const panel = section.querySelector(".story-panel");
        const copy = section.querySelector(".story-copy");
        const valuesHeading = section.querySelector(".story-values-heading");
        const valueCards = Array.from(
          section.querySelectorAll(".story-value-card"),
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
          defaults: { ease: "power3.out", duration: 0.8 },
        });

        if (panel) {
          timeline.fromTo(
            panel,
            { autoAlpha: 0, y: 24, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1 },
          );
        }

        if (copy) {
          timeline.fromTo(
            copy,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0 },
            panel ? "-=0.45" : 0,
          );
        }

        if (valuesHeading) {
          timeline.fromTo(
            valuesHeading,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0 },
            panel ? "-=0.45" : 0,
          );
        }

        if (valueCards.length > 0) {
          timeline.fromTo(
            valueCards,
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, stagger: 0.12 },
            "-=0.35",
          );
        }

        const starLayers = section.querySelectorAll(".story-star");

        if (starLayers.length > 0) {
          gsap.fromTo(
            starLayers,
            { autoAlpha: 0.2, scale: 0.9 },
            {
              autoAlpha: () => gsap.utils.random(0.65, 1),
              scale: () => gsap.utils.random(1, 1.12),
              duration: 1.2,
              repeat: -1,
              repeatDelay: 0.6,
              yoyo: true,
              stagger: { each: 0.2, from: "random" },
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play pause resume pause",
              },
            },
          );
        }
      });
    });

    return () => media.revert();
  }, []);

  return (
    <article ref={articleRef} className="min-h-svh bg-night px-6 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-2xl">
          <Eyebrow className="story-page-eyebrow">{text.eyebrow}</Eyebrow>
          <h1 className="story-page-title mt-4 font-display text-5xl font-medium italic leading-[1.1] text-cream sm:text-6xl">
            {text.title}
          </h1>
          <p className="story-page-intro mt-5 max-w-lg text-base leading-relaxed text-lavender">
            {text.intro}
          </p>
        </header>

        <div className="mt-20 space-y-24">
          {text.sections.map((s, i) => (
            <section key={s.key} className="story-scroll-section grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <Panel kind={s.key} />
              </div>
              <div className="story-copy">
                <Eyebrow>{s.label}</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-medium italic leading-tight text-cream sm:text-5xl">
                  {s.heading}
                </h2>
                <p className="mt-5 max-w-md text-base leading-8 text-lavender">{s.body}</p>
              </div>
            </section>
          ))}

          <section className="story-scroll-section border-t border-white/10 pt-16">
            <div className="grid items-start gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
              <div className="story-values-heading">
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
                  <li key={v.title} className="story-value-card rounded-xl border border-white/10 bg-night-2 p-6">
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