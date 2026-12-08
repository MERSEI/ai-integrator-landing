"use client";

import Link from "next/link";
import { useState } from "react";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Боли как список дел: посетитель сам отмечает, что про него. Отмеченный пункт
 * зачёркивается тем же маркером, что и список на первом экране, под ним
 * появляется инструмент, который это закрывает, а справа собирается план
 * внедрения. Анимация отвечает на действие, поэтому она уместна в секции,
 * где первый экран уже потратил «одно главное движение».
 */
export default function ProblemsChecklist({ locale }: { locale: Locale }) {
  const t = getContent(locale).problems;
  const [picked, setPicked] = useState<number[]>([]);

  const toggle = (i: number) =>
    setPicked((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i].sort((a, b) => a - b),
    );

  const counter = t.counter
    .replace("{done}", String(picked.length))
    .replace("{total}", String(t.items.length));

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-12">
      <div>
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <p className="text-sm font-medium text-primary-light">{t.hint}</p>
          <p className="text-sm tabular-nums text-secondary" aria-live="polite">
            {counter}
          </p>
        </div>

        <ul className="space-y-3">
          {t.items.map((problem, i) => {
            const on = picked.includes(i);
            const fix = t.fixes[i];
            return (
              <li key={problem}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(i)}
                  className={`group grid min-h-14 w-full cursor-pointer grid-cols-[22px_1fr] gap-x-3 rounded-lg border p-4 text-left transition-colors duration-200 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    on
                      ? "border-accent/40 bg-accent/[0.06]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-[5px] border-2 transition-colors duration-150 ${
                      on ? "border-accent bg-accent text-dark" : "border-primary-light/60 text-transparent"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4">
                      <path
                        d="M4 12.5 9.5 18 20 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`marker-strike text-primary-light ${on ? "marker-strike-on text-primary" : ""}`}
                    >
                      {problem}
                    </span>
                    {fix && (
                      <span
                        className={`disclosure ${on ? "disclosure-open" : ""}`}
                        aria-hidden={!on}
                      >
                        <span>
                          <span className="block pt-2 text-sm text-secondary">
                            {t.fixedBy}{" "}
                            <span className="font-semibold text-accent">{fix.tool}</span>
                          </span>
                        </span>
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="card-glass mt-6 p-6">
          <p className="font-heading font-semibold tracking-tight text-primary">{t.boxTitle}</p>
          <ul className="mt-5 space-y-4">
            {t.boxItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-secondary">
                <span
                  className="mt-[0.6em] h-0.5 w-3 shrink-0 bg-warning"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* План — та же «бумажная» карточка, что и список дел на первом экране:
          светлая на тёмном, это главный предмет секции. */}
      <aside className="rounded-xl bg-light p-6 text-dark shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-8 lg:sticky lg:top-24">
        <p className="border-b-2 border-dark/80 pb-4 font-heading text-xl font-semibold">
          {t.planTitle}
        </p>
        {picked.length === 0 ? (
          <p className="mt-5 text-[15px] leading-relaxed text-[#4B5A52]">{t.planEmpty}</p>
        ) : (
          <ol className="mt-2">
            {picked.map((i) => {
              const fix = t.fixes[i];
              if (!fix) return null;
              return (
                <li
                  key={fix.slug}
                  className="plan-item-in grid grid-cols-[22px_1fr] gap-x-3 border-b border-dark/15 py-3.5"
                >
                  <span
                    className="mt-0.5 h-[22px] w-[22px] rounded-[5px] border-2 border-dark"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-medium sm:text-base">
                    {t.planItem.replace("{tool}", "")}
                    <Link
                      href={localePath(locale, `/apps/${fix.slug}`)}
                      className="font-semibold underline decoration-dark/30 underline-offset-[3px] hover:decoration-dark"
                    >
                      {fix.tool}
                    </Link>
                  </span>
                </li>
              );
            })}
          </ol>
        )}
        <a
          href="#final-cta"
          className={`mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md px-5 font-semibold transition-colors duration-200 ${
            picked.length
              ? "bg-dark text-light hover:bg-surface-2"
              : "pointer-events-none bg-dark/10 text-dark/50"
          }`}
          aria-disabled={picked.length === 0}
          tabIndex={picked.length ? undefined : -1}
        >
          {t.planCta}
        </a>
      </aside>
    </div>
  );
}
