const storageKey = (shareCode) => `live-quiz:${shareCode}`;

const currentUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("DR_KROK_user"));
    return user?.id ?? user?.user_id ?? user?.client_id ?? null;
  } catch {
    return null;
  }
};

/** Unfinished work saved in this tab. Another student's answers are never restored. */
export const loadDraft = (shareCode) => {
  try {
    const draft = JSON.parse(sessionStorage.getItem(storageKey(shareCode)));
    return draft && draft.userId === currentUserId() ? draft : null;
  } catch {
    return null;
  }
};

export const saveDraft = (shareCode, draft) => {
  try {
    sessionStorage.setItem(
      storageKey(shareCode),
      JSON.stringify({ ...draft, userId: currentUserId() })
    );
  } catch {
    // Storage blocked or full: the answers stay in memory
  }
};

export const clearDraft = (shareCode) => {
  try {
    sessionStorage.removeItem(storageKey(shareCode));
  } catch {
    // Nothing to clear
  }
};

/** "empty", "partial" or "complete". */
export const getAnswerState = (question, answer) => {
  let done = 0;
  let total = 1;
  if (question.type === "matching") {
    done = Object.keys(answer || {}).length;
    total = question.matching_data?.descriptions?.length || 0;
  } else if (question.type === "categorization") {
    done = Object.values(answer || {}).flat().length;
    total = question.categorization_data?.items?.length || 0;
  } else {
    done = answer ? 1 : 0;
  }
  if (done === 0) return "empty";
  return done < total ? "partial" : "complete";
};

/** One entry per question, unanswered ones included, as the API expects. */
export const buildAnswers = (questions, answers) =>
  questions.map((question) => {
    const answer = answers[question.id];
    if (question.type === "matching") {
      return { question_id: question.id, matches: answer || {} };
    }
    if (question.type === "categorization") {
      return { question_id: question.id, categories: answer || {} };
    }
    return { question_id: question.id, selected_option_id: answer ?? null };
  });

export const formatTimer = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return `${hours ? `${hours}:` : ""}${pad(minutes)}:${pad(total % 60)}`;
};

/** Scores can be fractions such as 1.67; whole numbers show without decimals. */
export const formatScore = (value) => String(Math.round((Number(value) || 0) * 100) / 100);

const IMAGE_BASE_KEY = "live-quiz:image-base";
const DEFAULT_IMAGE_BASE = "https://admin.dr-krok.com/public";

/** Remembers the public file URL prefix from the full image links in the quiz. */
export const rememberImageBase = (questions) => {
  const url = questions
    .flatMap((q) => [q.image_url, ...(q.options || []).map((o) => o.image_url)])
    .find((u) => /^https?:\/\/.+\/storage\//.test(u || ""));
  if (!url) return;
  try {
    sessionStorage.setItem(IMAGE_BASE_KEY, url.slice(0, url.indexOf("/storage/")));
  } catch {
    // The default prefix is used
  }
};

/** The results send relative image paths (/storage/...). */
export const resolveImageUrl = (url) => {
  if (!url || /^(https?:|data:)/.test(url)) return url || null;
  let base = DEFAULT_IMAGE_BASE;
  try {
    base = sessionStorage.getItem(IMAGE_BASE_KEY) || base;
  } catch {
    // Use the default prefix
  }
  return `${base}/${url.replace(/^\/+/, "")}`;
};
