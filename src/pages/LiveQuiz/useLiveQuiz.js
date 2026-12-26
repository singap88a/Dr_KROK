import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../../context/ApiContext";
import { loginPathFor } from "../../utils/loginRedirect";
import {
  buildAnswers,
  clearDraft,
  loadDraft,
  rememberImageBase,
  saveDraft,
} from "./liveQuizUtils";

const POLL_MS = 5000;
const POLLED_VIEWS = ["open", "closed", "inactive", "empty"];

const toResult = (quiz, attempt) => ({
  quiz,
  attempt: { ...attempt, breakdown: attempt?.breakdown || attempt?.answers || [] },
});

/**
 * Loads a live quiz, follows the lecturer's switches and submits the answers.
 * `view`: loading | open | result | closed | inactive | empty | forbidden | notFound | error
 */
export function useLiveQuiz(shareCode) {
  const navigate = useNavigate();
  const { getAuthToken, getLiveQuiz, getLiveQuizStatus, getLiveQuizResult, submitLiveQuiz } =
    useApi();

  const [view, setView] = useState("loading");
  const [serverMessage, setServerMessage] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [draft, setDraft] = useState(null);
  const [result, setResult] = useState(null);
  // What stops the student while solving: null | "closed" | "inactive"
  const [blocked, setBlocked] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const submittingRef = useRef(false);
  const loadRef = useRef(null);

  const goToLogin = useCallback(
    () => navigate(loginPathFor(`/live-quiz/${shareCode}`), { replace: true }),
    [navigate, shareCode]
  );

  const showResult = useCallback(
    (resultQuiz, attempt) => {
      clearDraft(shareCode);
      setResult(toResult(resultQuiz, attempt));
      setView("result");
    },
    [shareCode]
  );

  const showError = useCallback(
    (err) => {
      if (err?.name === "AbortError") return;
      if (err?.status === 401) return goToLogin();
      setServerMessage(err?.data?.message || "");
      if (err?.status === 403) setView("forbidden");
      else if (err?.status === 404) setView("notFound");
      else setView("error");
    },
    [goToLogin]
  );

  const load = useCallback(
    async ({ silent = false } = {}) => {
      if (!getAuthToken()) return goToLogin();
      loadRef.current?.abort();
      const controller = new AbortController();
      loadRef.current = controller;
      if (!silent) setView("loading");
      try {
        const data = await getLiveQuiz(shareCode, controller.signal);
        if (controller.signal.aborted) return;
        setServerMessage(data?.message || "");

        if (data?.status === "already_completed") {
          showResult(data.quiz, data.attempt);
        } else if (data?.status === "open") {
          const questions = data.quiz?.questions || [];
          if (questions.length === 0) return setView("empty");
          rememberImageBase(questions);
          const saved = loadDraft(shareCode);
          setQuiz({ ...data.quiz, questions });
          setDraft({
            answers: saved?.answers || {},
            startedAt: saved?.startedAt || Date.now(),
            questionStartedAt: saved?.questionStartedAt || {},
            index: Math.min(saved?.index || 0, questions.length - 1),
          });
          setBlocked(null);
          setSubmitError(null);
          setView("open");
        } else if (["closed", "inactive", "empty"].includes(data?.status)) {
          setView(data.status);
        } else {
          setView("error");
        }
      } catch (err) {
        if (!controller.signal.aborted) showError(err);
      }
    },
    [shareCode, getAuthToken, getLiveQuiz, goToLogin, showError, showResult]
  );

  useEffect(() => {
    load();
    return () => loadRef.current?.abort();
  }, [load]);

  useEffect(() => {
    if (draft && view === "open") saveDraft(shareCode, draft);
  }, [draft, view, shareCode]);

  // Follow the lecturer's switches
  useEffect(() => {
    if (!POLLED_VIEWS.includes(view)) return undefined;
    const controller = new AbortController();
    let timer;
    const check = async () => {
      clearTimeout(timer);
      try {
        const status = await getLiveQuizStatus(shareCode, controller.signal);
        if (controller.signal.aborted) return;
        const isOpen = Boolean(status?.is_active && status?.is_accepting_answers);
        if (view === "open") {
          setBlocked(isOpen ? null : status?.is_active ? "closed" : "inactive");
        } else if (isOpen) {
          await load({ silent: true });
        } else if (view !== "empty") {
          setView(status?.is_active ? "closed" : "inactive");
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err?.status === 404) return setView("notFound");
        // A missed check is fine: the next one follows
      }
      if (controller.signal.aborted) return;
      clearTimeout(timer);
      timer = setTimeout(check, POLL_MS);
    };
    timer = setTimeout(check, POLL_MS);
    // Phones pause timers in the background: check as soon as the student is back
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [view, shareCode, getLiveQuizStatus, load]);

  const submit = useCallback(async () => {
    if (submittingRef.current || !quiz || !draft) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const data = await submitLiveQuiz(shareCode, buildAnswers(quiz.questions, draft.answers));
      showResult(quiz, data.result);
    } catch (err) {
      if (err?.status === 422) {
        // Already submitted (another tab or a lost reply), or the quiz was just closed
        try {
          const data = await getLiveQuizResult(shareCode);
          showResult(data.quiz, data.attempt);
        } catch (resultErr) {
          if (resultErr?.data?.status !== "not_submitted") showError(resultErr);
          else {
            await load({ silent: true });
            setSubmitError("rejected");
            setServerMessage(err?.data?.message || "");
          }
        }
      } else if ([401, 403, 404].includes(err?.status)) {
        showError(err); // The answers stay saved in this tab
      } else {
        setSubmitError("network");
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, [quiz, draft, shareCode, submitLiveQuiz, getLiveQuizResult, load, showError, showResult]);

  return {
    view,
    serverMessage,
    quiz,
    draft,
    setDraft,
    result,
    blocked,
    submitting,
    submitError,
    submit,
    reload: load,
  };
}
