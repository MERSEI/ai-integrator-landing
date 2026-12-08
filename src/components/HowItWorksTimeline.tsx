"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/content/types";
import { FiCheck } from "./icons";

/**
 * Обещание «72 часа» как шкала, которую прокручивает сам посетитель: чем ниже
 * он листает, тем больше часов прошло с заявки, и шаги отмечаются в списке по
 * мере того, как маркер до них доходит. Движение привязано к скроллу, а не
 * играет само — его можно остановить и отмотать назад.
 *
 * Шкала нелинейная: первые два шага занимают часы, третий — двое суток. В
 * линейной два первых шага слиплись бы в начале полосы.
 */
const HOURS_AT = [0, 1, 4, 72];

function hoursFor(p: number) {
  const seg = Math.min(2, Math.floor(p * 3));
  const local = p * 3 - seg;
  const from = HOURS_AT[seg] ?? 0;
  const to = HOURS_AT[seg + 1] ?? 72;
  return Math.round(from + (to - from) * Math.min(1, local));
}

export default function HowItWorksTimeline({
  steps,
  clockLabel,
  hoursUnit,
}: {
  steps: Step[];
  clockLabel: string;
  hoursUnit: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 — верх блока у нижней трети экрана, 1 — низ блока поднялся до середины.
      const start = vh * 0.85;
      const end = vh * 0.45 - r.height;
      const next = (start - r.top) / (start - end);
      setP(Math.max(0, Math.min(1, next)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const hours = hoursFor(p);

  return (
    <div ref={ref} className="mt-14">
      <div className="mb-8">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <span className="text-sm text-secondary">{clockLabel}</span>
          <span className="font-heading text-2xl font-semibold tabular-nums text-primary sm:text-3xl">
            {hours}
            <span className="ml-1 text-base text-secondary">{hoursUnit}</span>
          </span>
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-white/[0.06]" aria-hidden="true">
          <div
            className="clock-fill absolute inset-0 rounded-full bg-accent"
            style={{ "--p": p } as React.CSSProperties}
          />
          {[1, 2].map((k) => (
            <span
              key={k}
              className="absolute top-0 h-full w-0.5 bg-dark/70"
              style={{ left: `${(k / 3) * 100}%` }}
            />
          ))}
        </div>
      </div>

      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => {
          const done = p >= (i + 1) / 3 - 0.001;
          return (
            <li
              key={step.number}
              className={`card-glass relative h-full p-7 transition-colors duration-300 ${
                done ? "border-accent/35" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md border-2 transition-colors duration-200 ${
                    done ? "border-accent bg-accent text-dark" : "border-white/25 text-transparent"
                  }`}
                  aria-hidden="true"
                >
                  <FiCheck size={16} />
                </span>
                <span className="text-sm font-medium tabular-nums text-secondary">
                  {step.time}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-primary">
                <span className={`marker-strike ${done ? "marker-strike-on" : ""}`}>
                  {step.title}
                </span>
              </h3>
              <ul className="mt-5 space-y-3">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-secondary">
                    <span className="mt-[0.6em] h-0.5 w-2.5 shrink-0 bg-white/30" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
