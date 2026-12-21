"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLang } from "./LanguageProvider";
import { gsap } from "gsap";

export default function Hero() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(sectionRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .fromTo(
          imageRef.current,
          { autoAlpha: 0, scale: 1.04 },
          { autoAlpha: 1, scale: 1, duration: 1.2 },
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5 },
          "-=0.7",
        )
        .fromTo(
          titleRef.current,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0 },
          "-=0.2",
        )
        .fromTo(
          subtitleRef.current,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0 },
          "-=0.45",
        );
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-svh overflow-hidden bg-night"
    >
      <div
        ref={imageRef}
        className="absolute inset-y-0 left-0 w-full mask-[linear-gradient(to_right,black_40%,transparent_100%)] lg:w-[62%]"
      >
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
          <span
            ref={ruleRef}
            className="block h-px w-12 origin-left bg-gold"
            aria-hidden="true"
          />
          <h1
            ref={titleRef}
            className="mt-6 font-display text-5xl font-medium italic leading-[1.05] text-cream sm:text-6xl xl:text-7xl"
          >
            {t.hero.before} <span className="text-gold">{t.hero.accent}</span>
          </h1>
          <p
            ref={subtitleRef}
            className="mt-5 text-base text-lavender sm:text-lg"
          >
            {t.hero.sub}
          </p>
        </div>
      </div>
    </section>
  );
}
