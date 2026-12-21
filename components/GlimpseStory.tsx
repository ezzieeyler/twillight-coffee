"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export default function GlimpseStory() {
    const { t } = useLang();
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
                    ".story-eyebrow",
                    { autoAlpha: 0, x: -18 },
                    { autoAlpha: 1, x: 0, duration: 0.5 },
                )
                .fromTo(
                    ".story-title",
                    { autoAlpha: 0, y: 28 },
                    { autoAlpha: 1, y: 0 },
                    "-=0.2",
                )
                .fromTo(
                    ".story-description",
                    { autoAlpha: 0, y: 20 },
                    { autoAlpha: 1, y: 0 },
                    "-=0.25",
                );
        });

        return () => media.revert();
    }, []);

    return (
    <section ref={sectionRef} id="story" className="bg-night px-6 pb-24 pt-4">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
            <div className="flex flex-col gap-6 ">
                <div>
                    <p className="story-eyebrow flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
                        <span className="h-px w-8 bg-gold" aria-hidden="true" />
                        {t.story.subtitle}
                    </p>
                    <h2 className="story-title mt-4 font-display text-5xl font-medium italic text-cream sm:text-6xl">
                        {t.story.title}
                    </h2>
                </div>
                <p className="story-description text-base leading-relaxed text-lavender md:text-lg lg:text-xl">
                    {t.story.desc}
                </p>
            </div>
        </div>
    </section>
    );
}