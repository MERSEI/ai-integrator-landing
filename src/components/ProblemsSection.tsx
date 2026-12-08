import Reveal from "./Reveal";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import ProblemsChecklist from "./ProblemsChecklist";

export default function ProblemsSection({ locale }: { locale: Locale }) {
  const t = getContent(locale).problems;

  return (
    <section
      id="problems"
      className="relative overflow-hidden bg-surface py-20 [content-visibility:auto] [contain-intrinsic-size:auto_900px] sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            {t.titleLead}
            <span className="text-gradient">{t.titleAccent}</span>
          </h2>
        </Reveal>

        {/* Боли — интерактивный список: посетитель отмечает своё, справа
            собирается план из инструментов. Картинка-воронка ушла: план
            говорит то же самое, но про конкретного посетителя. */}
        <Reveal className="mt-12">
          <ProblemsChecklist locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
