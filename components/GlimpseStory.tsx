"use client";

import { useLang } from "./LanguageProvider";


export default function GlimpseStory() {
    const { t } = useLang();

    return (
    <section id="story" className="bg-night px-6 pb-24 pt-4">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-14">
            <div className="flex flex-col gap-6 ">
                <div>
                    <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
                        <span className="h-px w-8 bg-gold" aria-hidden="true" />
                        {t.story.subtitle}
                    </p>
                    <h2 className="mt-4 font-display text-5xl font-medium italic text-cream sm:text-6xl">
                        {t.story.title}
                    </h2>
                </div>
                <p className="text-base md:text-lg lg:text-xl  leading-relaxed text-lavender ">{t.story.desc}</p>
            </div>
        </div>
    </section>
    )
};