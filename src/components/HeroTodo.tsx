import Link from "next/link";
import { getContent } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Главный визуал первого экрана: список дел владельца бизнеса, который
 * закрывают инструменты. Одна оркестрованная анимация на загрузке — пункты
 * зачёркиваются маркером по очереди, рядом появляется инструмент и время.
 * Ключевые кадры — в globals.css (.todo-*); с «меньше движения» список сразу
 * показан закрытым.
 */
export default function HeroTodo({ locale }: { locale: Locale }) {
  const t = getContent(locale).hero.todo;

  return (
    <figure className="todo-card relative rounded-xl bg-light p-6 text-dark shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-8">
      <figcaption className="flex flex-col gap-1 border-b-2 border-dark/80 pb-4">
        <span className="font-heading text-xl font-semibold sm:text-2xl">{t.title}</span>
        <span className="text-sm text-[#4B5A52]">{t.note}</span>
      </figcaption>

      <ol className="mt-2">
        {t.items.map((item, i) => (
          <li
            key={item.slug}
            className="todo-item grid grid-cols-[22px_1fr] gap-x-3 border-b border-dark/15 py-3.5"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span
              className="todo-box mt-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-[5px] border-2 border-dark"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="todo-tick h-4 w-4">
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
              <span className="todo-task relative text-[15px] font-medium leading-snug sm:text-base">
                {item.task}
              </span>
              <span className="todo-meta mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-[#4B5A52]">
                <Link
                  href={localePath(locale, `/apps/${item.slug}`)}
                  className="inline-flex min-h-6 items-center font-semibold text-dark underline decoration-dark/30 underline-offset-[3px] transition-colors hover:decoration-dark"
                >
                  {item.tool}
                </Link>
                <span>{item.time}</span>
              </span>
            </span>
          </li>
        ))}
      </ol>

      <p className="todo-left mt-5 flex items-start gap-3 text-[15px] font-semibold sm:text-base">
        <span
          className="mt-0.5 h-[22px] w-[22px] shrink-0 rounded-[5px] border-2 border-dark"
          aria-hidden="true"
        />
        {t.footer}
      </p>
    </figure>
  );
}
