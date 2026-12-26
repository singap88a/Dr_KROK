import React from "react";
import { useTranslation } from "react-i18next";
import { FaTimes } from "react-icons/fa";
import { cardClass, useTapOrDrag } from "./useTapOrDrag";

const POOL = null;

/** Terms on top, one slot per description below. Answer: { descriptionId: termId }. */
export default function MatchingQuestion({ question, answer = {}, onChange }) {
  const { t } = useTranslation();
  const { terms = [], descriptions = [] } = question.matching_data || {};

  // A term sits in one slot only; the slot's previous term goes back to the top
  const placeTerm = (termId, descriptionId) => {
    const next = Object.fromEntries(Object.entries(answer).filter(([, id]) => id !== termId));
    if (descriptionId !== POOL) next[descriptionId] = termId;
    onChange(next);
  };
  const { pickedId, cardProps, targetProps } = useTapOrDrag(placeTerm);

  const usedTerms = new Set(Object.values(answer));
  const freeTerms = terms.filter((term) => !usedTerms.has(term.id));

  return (
    <div className="space-y-5">
      <p className="text-xs text-text-muted">{t("liveQuiz.matchingHint")}</p>

      <div
        {...targetProps(POOL)}
        className="flex flex-wrap gap-2 p-3 border-2 border-dashed min-h-[68px] rounded-xl border-border"
      >
        {freeTerms.map((term) => (
          <button
            key={term.id}
            type="button"
            dir="auto"
            {...cardProps(term.id)}
            className={cardClass(pickedId === term.id)}
          >
            {term.text}
          </button>
        ))}
        {freeTerms.length === 0 && (
          <span className="m-auto text-xs text-text-muted">{t("liveQuiz.allTermsUsed")}</span>
        )}
      </div>

      <ul className="space-y-3">
        {descriptions.map((description) => {
          const term = terms.find((item) => item.id === answer[description.id]);
          return (
            <li
              key={description.id}
              className="grid gap-3 p-3 border rounded-xl sm:grid-cols-2 sm:items-center border-border bg-background"
            >
              <span dir="auto" className="text-sm break-words whitespace-pre-line text-text">
                {description.text}
              </span>
              <div
                {...targetProps(description.id)}
                className={`flex items-center gap-2 p-1.5 min-h-[56px] rounded-xl border-2 border-dashed ${
                  pickedId !== null ? "border-primary bg-cyan-500/10 cursor-pointer" : "border-border"
                }`}
              >
                {term ? (
                  <>
                    <button
                      type="button"
                      dir="auto"
                      {...cardProps(term.id)}
                      // With another term in hand, a tap here swaps it in
                      {...(pickedId !== null && pickedId !== term.id
                        ? { onClick: undefined }
                        : null)}
                      className={`${cardClass(pickedId === term.id)} flex-1 min-w-0`}
                    >
                      {term.text}
                    </button>
                    <button
                      type="button"
                      aria-label={t("liveQuiz.returnItem", { text: term.text })}
                      onClick={(e) => {
                        e.stopPropagation();
                        placeTerm(term.id, POOL);
                      }}
                      className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 text-text-muted hover:text-red-500"
                    >
                      <FaTimes />
                    </button>
                  </>
                ) : (
                  <button type="button" className="flex-1 min-h-[44px] text-xs text-text-muted">
                    {t("liveQuiz.placeHere")}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
