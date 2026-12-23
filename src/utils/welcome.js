const KEY = "welcome-seen";

const today = () => new Date().toDateString();

/** True if the welcome screen was already shown today in this session. */
export function welcomeSeenToday() {
  try { return sessionStorage.getItem(KEY) === today(); } catch { return false; }
}

export function markWelcomeSeen() {
  try { sessionStorage.setItem(KEY, today()); } catch { /* storage unavailable */ }
}

/** On logout: the next login shows it again. */
export function resetWelcome() {
  try { sessionStorage.removeItem(KEY); } catch { /* storage unavailable */ }
}
