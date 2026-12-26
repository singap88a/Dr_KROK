/**
 * Return path after signing in: /login?redirect=/live-quiz/CODE
 * Kept in sessionStorage so it also survives the trip to Google or Apple and back.
 */
const KEY = "DR_KROK_login_redirect";
const MAX_AGE_MS = 30 * 60 * 1000;

// Only paths inside this site: never let a link send the user to another domain
const isSafePath = (path) =>
  typeof path === "string" && /^\/(?![/\\])/.test(path) && !/[\\\s]/.test(path);

export const loginPathFor = (path) => `/login?redirect=${encodeURIComponent(path)}`;

export const rememberLoginRedirect = (search) => {
  const path = new URLSearchParams(search).get("redirect");
  if (!isSafePath(path)) return;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ path, savedAt: Date.now() }));
  } catch {
    // Storage blocked: sign-in falls back to its default page
  }
};

/** Returns the remembered path once, or null. */
export const takeLoginRedirect = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
    const isRecent = saved && Date.now() - saved.savedAt < MAX_AGE_MS;
    return isRecent && isSafePath(saved.path) ? saved.path : null;
  } catch {
    return null;
  }
};
