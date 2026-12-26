import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaCheck, FaTimes } from "react-icons/fa";
import { DATE_TIME, formatUkraineDate } from "../../../utils/ukraineTime";
import { formatScore } from "../liveQuizUtils";
import ZoomableImage from "./ZoomableImage";

const RIGHT = "border-emerald-500/60 bg-emerald-500/10";
const WRONG = "border-red-500/60 bg-red-500/10";

function Mark({ ok }) {
  const { t } = useTranslation();
  const Icon = ok ? FaCheck : FaTimes;
  return (
    <Icon
      role="img"
      aria-label={t(ok ? "liveQuiz.correct" : "liveQuiz.wrong")}
      className={`shrink-0 mt-1 ${ok ? "text-emerald-600" : "text-red-500"}`}
    />
  );
}

function ChoiceReview({ item }) {
  const { t } = useTranslation();
  const selectedId = item.student_answer?.selected_option_id ?? null;

  return (
    <div className="space-y-2">
      {(item.options || []).map((option) => {
        const selected = option.id === selectedId;
        const correct = option.is_correct === true || option.id === item.correct_answer;
        return (
          <div
            key={option.id}
            className={`flex items-start gap-3 p-3 border rounded-xl ${
              correct ? RIGHT : selected ? WRONG : "border-border"
            }`}
          >
            {(correct || selected) && <Mark ok={correct} />}
            {option.image_url && <ZoomableImage url={option.image_url} className="w-32 h-24" />}
            <div className="flex-1 min-w-0">
              {option.text && (
                <p dir="auto" className="text-sm break-words text-text">
                  {option.text}
                </p>
              )}
              {(selected || correct) && (
                <p className="mt-0.5 text-xs font-semibold text-text-muted">
                  {[selected && t("liveQuiz.yourAnswer"), correct && t("liveQuiz.correctAnswer")]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              )}
            </div>
          </div>
        );
      })}
      {selectedId === null && <p className="text-xs text-text-muted">{t("liveQuiz.notAnswered")}</p>}
    </div>
  );
}

function MatchingReview({ item }) {
  const { t } = useTranslation();
  const { pairs = [], distractors = [] } = item.matching_pairs || {};
  const matches = item.student_answer?.matches || {};

  // "dist_2" is the second extra term; every other id belongs to a pair
  const termText = (id) => {
    const extra = /^dist_(\d+)$/.exec(id || "");
    return extra ? distractors[extra[1] - 1] : pairs.find((pair) => pair.id === id)?.term;
  };

  return (
    <ul className="space-y-2">
      {pairs.map((pair) => {
        const chosenId = matches[pair.id];
        const ok = chosenId === pair.id;
        return (
          <li key={pair.id} className={`flex gap-3 p-3 border rounded-xl ${ok ? RIGHT : WRONG}`}>
            <Mark ok={ok} />
            <div className="flex-1 min-w-0 space-y-1 text-sm break-words">
              <p dir="auto" className="whitespace-pre-line text-text">
                {pair.description}
              </p>
              <p className="text-text-secondary">
                {t("liveQuiz.yourAnswer")}:{" "}
                <strong dir="auto">{termText(chosenId) || t("liveQuiz.notAnswered")}</strong>
              </p>
              {!ok && (
                <p className="text-emerald-700 dark:text-emerald-400">
                  {t("liveQuiz.correctAnswer")}:{" "}
                  <strong dir="auto">{item.correct_answer?.[pair.id] || pair.term}</strong>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function CategorizationReview({ item }) {
  const { t } = useTranslation();
  const { categories = [], items = [] } = item.categorization_data || {};
  const placedIn = item.student_answer?.categories || {};

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {categories.map((category) => {
        const placedIds = placedIn[category.id] || [];
        const placed = items.filter((entry) => placedIds.includes(entry.id));
        const missing = items.filter(
          (entry) => entry.category_id === category.id && !placedIds.includes(entry.id)
        );
        return (
          <div key={category.id} className="p-3 space-y-2 border rounded-xl border-border">
            <h4 dir="auto" className="text-sm font-bold break-words text-text">
              {category.title}
            </h4>
            {placed.map((entry) => {
              const ok = entry.category_id === category.id;
              return (
                <div
                  key={entry.id}
                  className={`flex gap-2 p-2 text-sm border rounded-lg ${ok ? RIGHT : WRONG}`}
                >
                  <Mark ok={ok} />
                  <span dir="auto" className="flex-1 min-w-0 break-words text-text">
                    {entry.text}
                  </span>
                </div>
              );
            })}
            {missing.length > 0 && (
              <div className="pt-1">
                <p className="mb-1 text-xs font-semibold text-text-muted">{t("liveQuiz.missing")}</p>
                {missing.map((entry) => (
                  <p
                    key={entry.id}
                    dir="auto"
                    className="p-2 mb-1 text-sm break-words border border-dashed rounded-lg border-emerald-500/60 text-text-secondary"
                  >
                    {entry.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Review({ item }) {
  if (item.type === "matching") return <MatchingReview item={item} />;
  if (item.type === "categorization") return <CategorizationReview item={item} />;
  return <ChoiceReview item={item} />;
}

export default function QuizResult({ quiz, attempt }) {
  const { t } = useTranslation();
  // Submitted from the bottom of the last question: start at the score
  useEffect(() => window.scrollTo(0, 0), []);

  const percentage = Math.min(100, Math.max(0, Number(attempt.percentage) || 0));

  return (
    <div className="max-w-3xl px-4 py-8 mx-auto space-y-6">
      <section className="p-6 text-center border shadow-sm rounded-2xl bg-surface border-border">
        <h1 dir="auto" className="text-xl font-bold break-words sm:text-2xl text-text">
          {quiz?.title}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">{t("liveQuiz.submitted")}</p>

        <div
          className="flex items-center justify-center w-36 h-36 mx-auto my-6 rounded-full"
          style={{
            background: `conic-gradient(var(--primary) ${percentage * 3.6}deg, var(--accent) 0deg)`,
          }}
        >
          <div className="flex flex-col items-center justify-center rounded-full w-28 h-28 bg-surface">
            <span className="text-3xl font-black text-text">{formatScore(attempt.percentage)}%</span>
          </div>
        </div>

        <p className="text-lg font-bold text-text">
          {t("liveQuiz.score")}: {formatScore(attempt.score)} / {formatScore(attempt.total_score)}
        </p>
        {attempt.submitted_at && (
          <p className="mt-1 text-xs text-text-muted">
            {t("liveQuiz.submittedAt")}: {formatUkraineDate(attempt.submitted_at, DATE_TIME)} (
            {t("liveQuiz.ukraineTime")})
          </p>
        )}
      </section>

      <h2 className="text-lg font-bold text-text">{t("liveQuiz.review")}</h2>
      {attempt.breakdown.map((item, index) => (
        <section
          key={item.question_id ?? index}
          className="p-4 space-y-4 border shadow-sm sm:p-5 rounded-2xl bg-surface border-border"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 dir="auto" className="flex-1 min-w-0 font-semibold break-words whitespace-pre-line text-text">
              {index + 1}. {item.question_text}
            </h3>
            <span
              className={`px-2.5 py-1 text-xs font-bold rounded-lg shrink-0 ${
                item.is_correct
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : Number(item.earned_score) > 0
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "bg-red-500/15 text-red-700 dark:text-red-300"
              }`}
            >
              {formatScore(item.earned_score)} / {formatScore(item.score)}
            </span>
          </div>
          {item.image_url && <ZoomableImage url={item.image_url} className="w-full max-h-72" />}
          <Review item={item} />
        </section>
      ))}

      <div className="text-center">
        <Link
          to="/"
          className="inline-block px-6 py-3 text-sm font-semibold text-white rounded-xl bg-primary hover:brightness-110"
        >
          {t("liveQuiz.backHome")}
        </Link>
      </div>
    </div>
  );
}
