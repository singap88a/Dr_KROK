import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { extractAllLessons } from "../CourseLessons/courseLazyLoadingUtils";

/**
 * Previous / Next lesson buttons, shown on mobile only (the sidebar menu
 * button is easy to miss on small screens). Order follows the sidebar:
 * sections in order, lessons in order inside each section.
 */
export default function LessonNavigation({ sections, currentLesson, onLessonClick }) {
  const { t } = useTranslation();

  const allLessons = useMemo(() => extractAllLessons(sections), [sections]);

  if (!currentLesson || allLessons.length < 2) return null;

  const currentIndex = allLessons.findIndex(
    (l) => String(l.id) === String(currentLesson.id)
  );
  if (currentIndex === -1) return null;

  const prevLesson = allLessons[currentIndex - 1];
  const nextLesson = allLessons[currentIndex + 1];

  const baseBtn =
    "flex-1 min-w-0 flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex items-stretch gap-3 lg:hidden">
      <button
        type="button"
        onClick={() => prevLesson && onLessonClick(prevLesson)}
        disabled={!prevLesson}
        className={`${baseBtn} justify-start bg-surface border-border text-text hover:border-primary`}
        aria-label={t("courses.prev", "Previous")}
      >
        <FaChevronLeft className="text-xs shrink-0" />
        <span className="flex flex-col items-start min-w-0">
          <span>{t("courses.prev", "Previous")}</span>
          {prevLesson && (
            <span className="w-full text-xs font-normal truncate text-text-secondary">
              {prevLesson.title}
            </span>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={() => nextLesson && onLessonClick(nextLesson)}
        disabled={!nextLesson}
        className={`${baseBtn} justify-end bg-primary border-primary text-white hover:brightness-110`}
        aria-label={t("courses.next", "Next")}
      >
        <span className="flex flex-col items-end min-w-0">
          <span>{t("courses.next", "Next")}</span>
          {nextLesson && (
            <span className="w-full text-xs font-normal text-right truncate text-white/80">
              {nextLesson.title}
            </span>
          )}
        </span>
        <FaChevronRight className="text-xs shrink-0" />
      </button>
    </div>
  );
}
