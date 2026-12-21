"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const { t } = useLang();
  const { eyebrow, title, list } = t.testimonials;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(sectionRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
          defaults: { ease: "power3.out", duration: 0.7 },
        })
        .fromTo(
          ".testimonial-eyebrow",
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.5 },
        )
        .fromTo(
          ".testimonial-title",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0 },
          "-=0.2",
        )
        .fromTo(
          ".testimonial-card",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, stagger: 0.12 },
          "-=0.2",
        );
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="testimoni" className="bg-night px-6 pb-24">
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
        <p className="testimonial-eyebrow flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="testimonial-title mt-4 font-display text-5xl font-medium italic text-cream sm:text-6xl">
          {title}
        </h2>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {list.map((item) => (
            <li key={item.name} className="testimonial-card">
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