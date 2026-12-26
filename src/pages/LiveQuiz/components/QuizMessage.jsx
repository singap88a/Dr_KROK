import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaExclamationTriangle,
  FaHourglassHalf,
  FaInbox,
  FaLock,
  FaPauseCircle,
  FaSearch,
  FaUserLock,
} from "react-icons/fa";

const SCREENS = {
  notFound: { Icon: FaSearch, retry: false },
  forbidden: { Icon: FaUserLock, retry: true },
  closed: { Icon: FaLock, retry: true, waiting: true },
  inactive: { Icon: FaPauseCircle, retry: true, waiting: true },
  empty: { Icon: FaInbox, retry: true, waiting: true },
  error: { Icon: FaExclamationTriangle, retry: true },
};

/** Full-page message for every case where the quiz cannot be shown. */
export default function QuizMessage({ type, serverMessage, onRetry }) {
  const { t } = useTranslation();
  const { Icon, retry, waiting } = SCREENS[type] || SCREENS.error;

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4 py-12">
      <div
        role="status"
        className="w-full max-w-md p-6 text-center border shadow-sm sm:p-8 rounded-2xl bg-surface border-border"
      >
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-full bg-cyan-500/10 text-primary">
          <Icon className="text-2xl" />
        </div>
        <h1 className="mb-2 text-xl font-bold text-text">{t(`liveQuiz.${type}.title`)}</h1>
        <p className="text-sm leading-relaxed text-text-secondary">
          {t(`liveQuiz.${type}.text`, serverMessage)}
        </p>
        {waiting && (
          <p className="flex items-center justify-center gap-2 mt-4 text-xs text-text-muted">
            <FaHourglassHalf />
            {t("liveQuiz.autoRefresh")}
          </p>
        )}
        <div className="flex flex-col gap-3 mt-6 sm:flex-row sm:justify-center">
          {retry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl bg-primary hover:brightness-110"
            >
              {t("liveQuiz.tryAgain")}
            </button>
          )}
          <Link
            to="/"
            className="px-5 py-2.5 text-sm font-semibold border rounded-xl border-border text-text hover:border-primary"
          >
            {t("liveQuiz.backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
