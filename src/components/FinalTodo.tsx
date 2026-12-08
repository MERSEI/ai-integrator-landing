"use client";

import { useState, type ReactNode } from "react";

/**
 * Финал списка дел, который начался на первом экране. Над формой — один
 * незакрытый пункт; как только посетитель начинает заполнять форму, пункт
 * отмечается и зачёркивается маркером. Состояние отвечает на его действие,
 * а не играет само.
 */
export default function FinalTodo({
  title,
  item,
  doneLabel,
  children,
}: {
  title: string;
  item: string;
  doneLabel: string;
  children: ReactNode;
}) {
  const [done, setDone] = useState(false);
  const mark = () => setDone(true);

  return (
    <div className="w-full">
      <div
        className="final-todo mx-auto mb-8 w-full max-w-xl rounded-xl bg-light p-5 text-left text-dark shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-6"
        data-done={done}
      >
        <p className="text-sm text-[#4B5A52]">{title}</p>
        <p className="mt-3 grid grid-cols-[22px_1fr] gap-x-3 text-base font-semibold sm:text-lg">
          <span
            className={`mt-0.5 flex h-[22px] w-[22px] items-center justify-center rounded-[5px] border-2 border-dark transition-colors duration-200 ${
              done ? "bg-dark text-accent" : "text-transparent"
            }`}
            aria-hidden="true"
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
          <span>
            <span className="todo-final-text">{item}</span>
            <span
              className={`block text-sm font-medium text-[#4B5A52] transition-opacity duration-300 ${
                done ? "opacity-100" : "opacity-0"
              }`}
              aria-live="polite"
            >
              {done ? doneLabel : ""}
            </span>
          </span>
        </p>
      </div>

      {/* Любой ввод или фокус внутри формы считается началом заявки. */}
      <div onFocusCapture={mark} onInputCapture={mark}>
        {children}
      </div>
    </div>
  );
}
