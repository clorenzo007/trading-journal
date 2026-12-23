import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Welcome from "../../pages/Welcome";
import { markWelcomeSeen, welcomeSeenToday } from "../../utils/welcome";

/**
 * Shows the welcome lessons before the Dashboard, once per login and per day.
 * It closes with its button or by tapping Dashboard again in the menu.
 */
export default function WelcomeGate({ children }) {
  const { key } = useLocation();
  const [firstKey] = useState(key);
  const [open, setOpen] = useState(() => !welcomeSeenToday());
  const showing = open && key === firstKey;

  useEffect(() => {
    if (showing) markWelcomeSeen();
  }, [showing]);

  return showing ? <Welcome onContinue={() => setOpen(false)} /> : children;
}
