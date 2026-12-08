import CtaTabs from "./CtaTabs";
import HeroTodo from "./HeroTodo";
import TelegramButton from "./TelegramButton";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { FiCheck } from "./icons";

/**
 * Первый экран v3. Вместо декоративного фона (плёнка, 3D-сцена, граф
 * сценариев) — предметный образ: список дел владельца, который закрывают
 * инструменты. Слева обещание и форма, справа — то, как это выглядит в день.
 * Граф сценариев (ScenarioFlow) и фоновые слои остались в репозитории.
 */
export default function HeroSection({ locale }: { locale: Locale }) {
  const t = getContent(locale).hero;
  const words = t.headingLead.split(" ");
  const leadFirst = words.slice(0, 2).join(" ");
  const leadRest = words.slice(2).join(" ");

  return (
    <section className="relative overflow-hidden bg-dark pt-[72px]">
      <div className="container-section grid grid-cols-[minmax(0,1fr)] items-start gap-12 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
        <div>
          {/* Заголовок сплошным цветом: градиент по тексту рвётся на переносах. */}
          <h1 className="font-heading text-[30px] font-semibold leading-[1.12] tracking-tight text-primary sm:text-[40px] xl:text-[44px]">
            {/* Первые два слова («16 AI-инструментов») держим вместе от sm и выше:
                широкий Unbounded иначе отрывает «16» или «AI-». На телефоне строка
                уже экрана, поэтому там перенос разрешён. */}
            <span className="sm:whitespace-nowrap">{leadFirst}</span>{" "}
            {leadRest}
            {t.headingAccent}
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-primary-light">
            {t.subtitle}
          </p>

          <div className="mt-8 max-w-[34rem]">
            <CtaTabs locale={locale} cta={t.cta} source="hero" compact />
          </div>

          {/* Второй путь конверсии: кто не оставляет email — пишет в личку. */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm text-secondary">{t.orLabel}</span>
            <TelegramButton label={t.telegramCta} source="hero" />
            <a
              href="#results"
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-primary-light underline decoration-white/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-accent"
            >
              {t.secondaryCta}
            </a>
          </div>

          <ul className="mt-7 grid gap-2 text-sm text-secondary">
            {t.trust.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <FiCheck className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-2">
          <HeroTodo locale={locale} />
        </div>
      </div>
    </section>
  );
}
