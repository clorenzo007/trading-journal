import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Welcome from "../../pages/Welcome";

// Visit (history entry) whose lessons were already read. Kept outside the
// component so going back to that Dashboard doesn't show them again.
let readKey = null;

/**
 * Shows the welcome lessons before the Dashboard: when entering the app and on
 * every tap on Dashboard. Screens that return there on their own (saving or
 * cancelling a trade) skip it with `state: { skipWelcome: true }`.
 */
export default function WelcomeGate({ children }) {
  const { key, state } = useLocation();
  const [doneKey, setDoneKey] = useState(readKey);
  const showing = key !== doneKey && !state?.skipWelcome;

  useEffect(() => {
    if (showing) window.scrollTo(0, 0);
  }, [showing, key]);

  const onContinue = () => {
    readKey = key;
    setDoneKey(key);
    window.scrollTo(0, 0);
  };

  return showing ? <Welcome onContinue={onContinue} /> : children;
}
