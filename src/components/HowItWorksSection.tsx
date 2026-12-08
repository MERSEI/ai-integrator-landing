import Reveal from "./Reveal";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import HowItWorksTimeline from "./HowItWorksTimeline";

export default function HowItWorksSection({ locale }: { locale: Locale }) {
  const t = getContent(locale).howItWorks;

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-dark py-20 [content-visibility:auto] [contain-intrinsic-size:auto_900px] sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div className="container-section relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">{t.title}</h2>
          <p className="mt-4 text-lg text-secondary">{t.subtitle}</p>
        </Reveal>

        {/* Шкала 72 часов прокручивается скроллом, шаги отмечаются по мере
            того, как до них доходит маркер (см. HowItWorksTimeline). */}
        <HowItWorksTimeline
          steps={t.steps}
          clockLabel={t.clockLabel}
          hoursUnit={t.hoursUnit}
        />

        <Reveal className="mt-12 text-center">
          <p className="mx-auto max-w-xl font-heading text-xl font-semibold tracking-tight text-primary">
            {t.outroLead}
            <span className="text-gradient">{t.outroAccent}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
