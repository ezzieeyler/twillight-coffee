"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatRupiah, groups, menuItems, menuText, type Category, type GroupKey } from "@/lib/menu";
import { useLang } from "./LanguageProvider";

export default function MenuBrowser() {
  const { lang } = useLang();
  const params = useSearchParams();
  const kategori = params.get("kategori");
  const active: Category | "semua" = kategori === "minuman" || kategori === "makanan" ? kategori : "semua";
  const text = menuText[lang];

  const tabs = [
    { key: "semua", href: "/menu", label: text.all },
    { key: "minuman", href: "/menu?kategori=minuman", label: text.drinks },
    { key: "makanan", href: "/menu?kategori=makanan", label: text.food },
  ] as const;

  const visible = (Object.keys(groups) as GroupKey[]).filter(
    (g) => active === "semua" || groups[g].category === active,
  );

  return (
    <section className="min-h-svh bg-night px-6 pb-24 pt-32">
      <div className="mx-auto max-w-5xl">
        <p className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          {text.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-6xl font-medium italic text-cream sm:text-7xl">{text.title}</h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-lavender">{text.desc}</p>

        <nav aria-label={text.filter} className="mt-10 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = tab.key === active;
            return (
              <Link
                key={tab.key}
                href={tab.href}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gold text-night"
                    : "border border-white/15 text-cream hover:border-gold/60 hover:text-gold"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-14 space-y-16">
          {visible.map((g) => (
            <section key={g} aria-labelledby={`grup-${g}`}>
              <h2
                id={`grup-${g}`}
                className="border-b border-white/10 pb-3 font-display text-4xl font-medium italic text-cream"
              >
                {groups[g].label[lang]}
              </h2>

              <ul className="grid gap-x-14 md:grid-cols-2">
                {menuItems
                  .filter((item) => item.group === g)
                  .map((item) => (
                    <li key={item.name} className="border-b border-white/5 py-5">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-2xl font-medium italic text-cream">{item.name}</h3>
                        {item.badge && (
                          <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-gold">
                            {item.badge === "best" ? text.best : text.new}
                          </span>
                        )}
                        <span aria-hidden="true" className="mb-1 flex-1 border-b border-dotted border-white/20" />
                        <span className="text-sm font-semibold text-gold">{formatRupiah(item.price)}</span>
                      </div>
                      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-lavender">{item.desc[lang]}</p>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-14 text-xs text-lavender/80">{text.note}</p>
      </div>
    </section>
  );
}