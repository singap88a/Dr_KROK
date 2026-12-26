import React from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LoadingSpinner from "../../components/Common/LoadingSpinner";
import SEO from "../../components/SEO/SEO";
import QuizMessage from "./components/QuizMessage";
import QuizPlayer from "./components/QuizPlayer";
import QuizResult from "./components/QuizResult";
import { useLiveQuiz } from "./useLiveQuiz";

function LiveQuizContent({ shareCode }) {
  const live = useLiveQuiz(shareCode);

  if (live.view === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }
  if (live.view === "result") return <QuizResult {...live.result} />;
  if (live.view === "open") {
    // Switched off by the lecturer: hide the quiz. The answers are kept for later.
    if (live.blocked === "inactive") return <QuizMessage type="inactive" onRetry={() => live.reload()} />;
    return (
      <QuizPlayer
        quiz={live.quiz}
        draft={live.draft}
        setDraft={live.setDraft}
        blocked={live.blocked}
        submitting={live.submitting}
        submitError={live.submitError}
        serverMessage={live.serverMessage}
        onSubmit={live.submit}
      />
    );
  }
  return (
    <QuizMessage type={live.view} serverMessage={live.serverMessage} onRetry={() => live.reload()} />
  );
}

export default function LiveQuiz() {
  const { shareCode } = useParams();
  const { t } = useTranslation();
  return (
    <>
      <SEO title={t("liveQuiz.pageTitle")} noindex />
      <LiveQuizContent key={shareCode} shareCode={shareCode} />
    </>
  );
}
