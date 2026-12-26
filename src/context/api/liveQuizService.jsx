/** Live interactive quizzes, opened by students from a share link during a lecture. */
export function createLiveQuizService(request) {
  const path = (shareCode, action = "") =>
    `live-quiz/${encodeURIComponent(shareCode)}${action}`;

  // Everything here changes from one second to the next, so nothing is cached
  const getLiveQuizStatus = (shareCode, signal = null) =>
    request(path(shareCode, "/status"), { useCache: false, signal });

  const getLiveQuiz = (shareCode, signal = null) =>
    request(path(shareCode), { auth: true, useCache: false, signal });

  const getLiveQuizResult = (shareCode, signal = null) =>
    request(path(shareCode, "/my-result"), { auth: true, useCache: false, signal });

  const submitLiveQuiz = (shareCode, answers) =>
    request(path(shareCode, "/submit"), { method: "POST", body: { answers }, auth: true });

  return { getLiveQuizStatus, getLiveQuiz, getLiveQuizResult, submitLiveQuiz };
}
