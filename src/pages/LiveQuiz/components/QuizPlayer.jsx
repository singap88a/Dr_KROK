import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaClock, FaExclamationTriangle, FaLock } from "react-icons/fa";
import ChoiceQuestion from "./ChoiceQuestion";
import MatchingQuestion from "./MatchingQuestion";
import CategorizationQuestion from "./CategorizationQuestion";
import QuizDialog from "./QuizDialog";
import ZoomableImage from "./ZoomableImage";
import { formatScore, formatTimer, getAnswerState } from "../liveQuizUtils";

const QUESTION_TYPES = {
  matching: MatchingQuestion,
  categorization: CategorizationQuestion,
};

const RETRY_MS = 5000;

const DOT_CLASS = {
  empty: "border-border text-text-muted bg-background",
  partial: "border-amber-500 text-amber-700 dark:text-amber-300 bg-amber-500/15",
  complete: "border-cyan-600 text-white bg-primary",
};

export default function QuizPlayer({
  quiz,
  draft,
  setDraft,
  blocked,
  submitting,
  submitError,
  serverMessage,
  onSubmit,
}) {
  const { t } = useTranslation();
  const { questions } = quiz;
  const { answers, index, startedAt, questionStartedAt } = draft;
  const question = questions[index];
  const [confirming, setConfirming] = useState(false);
  const closeConfirm = useCallback(() => setConfirming(false), []);

  // ── Timers ────────────────────────────────────────────────────────────────
  const [now, setNow] = useState(() => Date.now());
  const hasTimer = quiz.duration_minutes > 0 || questions.some((q) => q.time_limit_seconds > 0);
  useEffect(() => {
    if (!hasTimer) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, [hasTimer]);

  const quizLeft =
    quiz.duration_minutes > 0 ? startedAt + quiz.duration_minutes * 60000 - now : null;
  const timeUp = quizLeft !== null && quizLeft <= 0;

  const questionLeft =
    question.time_limit_seconds > 0
      ? (questionStartedAt[question.id] ?? now) + question.time_limit_seconds * 1000 - now
      : null;
  const questionLocked = questionLeft !== null && questionLeft <= 0;

  const goTo = useCallback(
    (next) => {
      setDraft((d) => ({ ...d, index: Math.min(Math.max(next, 0), questions.length - 1) }));
      window.scrollTo({ top: 0 });
    },
    [setDraft, questions.length]
  );

  // A question's own time starts the first time it is shown
  useEffect(() => {
    if (!(question.time_limit_seconds > 0)) return;
    setDraft((d) =>
      d.questionStartedAt[question.id]
        ? d
        : { ...d, questionStartedAt: { ...d.questionStartedAt, [question.id]: Date.now() } }
    );
  }, [question, setDraft]);

  // Move on when the time runs out in front of the student, not when they return later
  const runningQuestionRef = useRef(null);
  useEffect(() => {
    if (questionLeft === null) return;
    if (!questionLocked) {
      runningQuestionRef.current = question.id;
    } else if (runningQuestionRef.current === question.id) {
      runningQuestionRef.current = null;
      if (index < questions.length - 1) goTo(index + 1);
    }
  }, [questionLeft, questionLocked, question.id, index, questions.length, goTo]);

  // Quiz time is over: hand in what there is, and keep trying if the network fails
  useEffect(() => {
    if (!timeUp || blocked || submitting || submitError === "rejected") return undefined;
    const timer = setTimeout(onSubmit, submitError === "network" ? RETRY_MS : 0);
    return () => clearTimeout(timer);
  }, [timeUp, blocked, submitting, submitError, onSubmit]);

  // ── Answers ───────────────────────────────────────────────────────────────
  const setAnswer = (value) =>
    setDraft((d) => ({ ...d, answers: { ...d.answers, [question.id]: value } }));

  const states = questions.map((q) => getAnswerState(q, answers[q.id]));
  const unfinished = states.filter((state) => state !== "complete").length;
  const isLast = index === questions.length - 1;
  const frozen = Boolean(blocked) || submitting || timeUp;
  const Question = QUESTION_TYPES[question.type] || ChoiceQuestion;

  return (
    <div className="max-w-3xl px-4 pt-6 pb-32 mx-auto space-y-4">
      <header className="pt-4">
        <h1 dir="auto" className="text-xl font-bold break-words sm:text-2xl text-text">
          {quiz.title}
        </h1>
        {quiz.description && (
          <p dir="auto" className="mt-1 text-sm break-words whitespace-pre-line text-text-secondary">
            {quiz.description}
          </p>
        )}
        <dl className="flex flex-wrap mt-3 text-xs gap-x-4 gap-y-1 text-text-muted">
          {[
            [t("liveQuiz.lesson"), quiz.lesson_title],
            [t("liveQuiz.group"), quiz.batch_name],
            [t("liveQuiz.totalScore"), formatScore(quiz.total_score)],
          ].map(
            ([label, value]) =>
              value && (
                <div key={label} className="flex gap-1">
                  <dt>{label}:</dt>
                  <dd dir="auto" className="font-semibold text-text-secondary">
                    {value}
                  </dd>
                </div>
              )
          )}
        </dl>
      </header>

      <div className="sticky top-[72px] sm:top-20 z-30 py-2 space-y-2 bg-background">
        <div className="flex items-center justify-between gap-3 px-4 py-3 border shadow-sm rounded-xl bg-surface border-border">
          <span className="text-sm font-bold text-text">
            {t("liveQuiz.question")} {index + 1} / {questions.length}
          </span>
          {quizLeft !== null && (
            <span
              role="timer"
              className={`flex items-center gap-2 text-base font-black tabular-nums ${
                quizLeft < 60000 ? "text-red-500" : "text-primary"
              }`}
            >
              <FaClock /> {formatTimer(quizLeft)}
            </span>
          )}
        </div>
        {blocked && (
          <div
            role="alert"
            className="flex items-start gap-3 px-4 py-3 text-sm font-semibold text-white bg-red-600 shadow-lg rounded-xl"
          >
            <FaLock className="mt-0.5 shrink-0" />
            <span>
              {t(`liveQuiz.${blocked}.title`)}. {t("liveQuiz.answersKept")}
            </span>
          </div>
        )}
        {!blocked && (timeUp || submitError) && (
          <div
            role="alert"
            className="flex items-start gap-3 px-4 py-3 text-sm font-semibold border rounded-xl bg-amber-100 text-amber-900 border-amber-300"
          >
            <FaExclamationTriangle className="mt-0.5 shrink-0" />
            <span>
              {timeUp && `${t("liveQuiz.timeUp")} `}
              {submitError === "network" && t("liveQuiz.submitFailed")}
              {submitError === "rejected" && t("liveQuiz.submitRejected", serverMessage)}
            </span>
          </div>
        )}
      </div>

      <nav aria-label={t("liveQuiz.questionList")} className="flex flex-wrap gap-2">
        {questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            aria-current={i === index ? "step" : undefined}
            aria-label={`${t("liveQuiz.question")} ${i + 1}: ${t(`liveQuiz.state.${states[i]}`)}`}
            onClick={() => goTo(i)}
            className={`w-10 h-10 text-sm font-bold border-2 rounded-full ${DOT_CLASS[states[i]]} ${
              i === index ? "ring-2 ring-offset-2 ring-cyan-600 ring-offset-[var(--background)]" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}
      </nav>

      <section className="p-4 space-y-5 border shadow-sm sm:p-6 rounded-2xl bg-surface border-border">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-primary">
            {t("liveQuiz.points", { score: formatScore(question.score) })}
          </span>
          {questionLeft !== null && (
            <span
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg tabular-nums ${
                questionLocked || questionLeft < 10000
                  ? "bg-red-500/15 text-red-600 dark:text-red-300"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
              }`}
            >
              {questionLocked ? <FaLock /> : <FaClock />}
              {questionLocked ? t("liveQuiz.questionTimeUp") : formatTimer(questionLeft)}
            </span>
          )}
        </div>

        <h2
          dir="auto"
          className="text-base font-semibold leading-relaxed break-words whitespace-pre-line sm:text-lg text-text"
        >
          {question.question_text}
        </h2>
        {question.image_url && (
          <ZoomableImage url={question.image_url} className="w-full max-h-[60vh]" />
        )}

        <div inert={frozen || questionLocked} className={frozen || questionLocked ? "opacity-50" : ""}>
          <Question
            key={question.id}
            question={question}
            answer={answers[question.id]}
            onChange={setAnswer}
          />
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-surface border-border">
        <div className="flex items-center max-w-3xl gap-3 px-4 py-3 mx-auto">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            className="px-4 py-3 text-sm font-semibold border rounded-xl border-border text-text disabled:opacity-40"
          >
            {t("liveQuiz.previous")}
          </button>
          {!isLast && (
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className={`flex-1 px-4 py-3 text-sm font-semibold rounded-xl ${
                unfinished === 0 ? "border border-border text-text" : "text-white bg-primary"
              }`}
            >
              {t("liveQuiz.next")}
            </button>
          )}
          {(isLast || unfinished === 0) && (
            <button
              type="button"
              disabled={Boolean(blocked) || submitting || (timeUp && submitError !== "rejected")}
              onClick={() => setConfirming(true)}
              className="flex-1 px-4 py-3 text-sm font-bold text-white rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? t("liveQuiz.submitting") : t("liveQuiz.submit")}
            </button>
          )}
        </div>
      </div>

      {confirming && !blocked && !submitting && (
        <QuizDialog
          label={t("liveQuiz.confirmTitle")}
          onClose={closeConfirm}
          className="w-full max-w-sm p-6 text-center border shadow-xl rounded-2xl bg-surface border-border"
        >
          <h2 className="text-lg font-bold text-text">{t("liveQuiz.confirmTitle")}</h2>
          <p className="mt-2 text-sm text-text-secondary">{t("liveQuiz.confirmText")}</p>
          {unfinished > 0 && (
            <p className="p-3 mt-4 text-sm font-semibold rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
              {t("liveQuiz.unfinished", { number: unfinished })}
            </p>
          )}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={closeConfirm}
              className="flex-1 px-4 py-3 text-sm font-semibold border rounded-xl border-border text-text"
            >
              {t("liveQuiz.keepSolving")}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirming(false);
                onSubmit();
              }}
              className="flex-1 px-4 py-3 text-sm font-bold text-white rounded-xl bg-emerald-600 hover:bg-emerald-700"
            >
              {t("liveQuiz.submitNow")}
            </button>
          </div>
        </QuizDialog>
      )}
    </div>
  );
}
