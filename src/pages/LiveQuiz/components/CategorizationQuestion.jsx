import React from "react";
import { useTranslation } from "react-i18next";
import { FaTimes } from "react-icons/fa";
import { cardClass, useTapOrDrag } from "./useTapOrDrag";

const POOL = null;

/** Item cards sorted into category columns. Answer: { categoryId: [itemId, ...] }. */
export default function CategorizationQuestion({ question, answer = {}, onChange }) {
  const { t } = useTranslation();
  const { categories = [], items = [] } = question.categorization_data || {};

  const placeItem = (itemId, categoryId) => {
    const next = {};
    Object.entries(answer).forEach(([id, itemIds]) => {
      const rest = itemIds.filter((other) => other !== itemId);
      if (rest.length > 0) next[id] = rest;
    });
    if (categoryId !== POOL) next[categoryId] = [...(next[categoryId] || []), itemId];
    onChange(next);
  };
  const { pickedId, cardProps, targetProps } = useTapOrDrag(placeItem);

  const placed = new Set(Object.values(answer).flat());
  const freeItems = items.filter((item) => !placed.has(item.id));

  return (
    <div className="space-y-5">
      <p className="text-xs text-text-muted">{t("liveQuiz.categorizationHint")}</p>

      <div
        {...targetProps(POOL)}
        className="flex flex-wrap gap-2 p-3 border-2 border-dashed min-h-[68px] rounded-xl border-border"
      >
        {freeItems.map((item) => (
          <button
            key={item.id}
            type="button"
            dir="auto"
            {...cardProps(item.id)}
            className={cardClass(pickedId === item.id)}
          >
            {item.text}
          </button>
        ))}
        {freeItems.length === 0 && (
          <span className="m-auto text-xs text-text-muted">{t("liveQuiz.allItemsSorted")}</span>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const itemIds = answer[category.id] || [];
          return (
            <div
              key={category.id}
              {...targetProps(category.id)}
              className={`p-3 rounded-xl border-2 space-y-2 min-h-[120px] ${
                pickedId !== null
                  ? "border-primary bg-cyan-500/10 cursor-pointer"
                  : "border-border bg-background"
              }`}
            >
              <button
                type="button"
                dir="auto"
                className="w-full text-sm font-bold break-words text-start text-text"
              >
                {category.title}
                <span className="font-normal text-text-muted"> ({itemIds.length})</span>
              </button>
              {itemIds.map((itemId) => {
                const item = items.find((other) => other.id === itemId);
                if (!item) return null;
                return (
                  <div key={itemId} className="flex items-center gap-1">
                    <button
                      type="button"
                      dir="auto"
                      {...cardProps(itemId)}
                      // With another card in hand, a tap here drops it in this column
                      {...(pickedId !== null && pickedId !== itemId ? { onClick: undefined } : null)}
                      className={`${cardClass(pickedId === itemId)} flex-1 min-w-0`}
                    >
                      {item.text}
                    </button>
                    <button
                      type="button"
                      aria-label={t("liveQuiz.returnItem", { text: item.text })}
                      onClick={(e) => {
                        e.stopPropagation();
                        placeItem(itemId, POOL);
                      }}
                      className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 text-text-muted hover:text-red-500"
                    >
                      <FaTimes />
                    </button>
                  </div>
                );
              })}
              {itemIds.length === 0 && (
                <p className="py-3 text-xs text-center text-text-muted">{t("liveQuiz.placeHere")}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
