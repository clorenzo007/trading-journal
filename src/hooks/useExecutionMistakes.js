import { useEffect, useState } from "react";
import { getListItems } from "../api/admin";
import { EXECUTION_MISTAKES } from "../utils/model";

/**
 * The user's execution mistakes, editable in Setup → Execution mistakes.
 * Returns [{ key, label }]. Trades store the `key` (review.mistakes), so renaming
 * a mistake in Setup updates its label everywhere without touching old trades.
 *
 * Falls back to the built-in EXECUTION_MISTAKES while loading or if the request fails.
 * The list is cached for the session; call refreshExecutionMistakes() after editing it.
 */
let cache = null;
let pending = null;
const listeners = new Set();

function toMistakes(items) {
  return (items || []).map((i) => ({ key: i.key || i.value, label: i.value }));
}

async function load() {
  if (!pending) {
    pending = getListItems("execution_mistake")
      .then((items) => {
        cache = toMistakes(items);
        listeners.forEach((fn) => fn(cache));
        return cache;
      })
      .catch(() => cache || EXECUTION_MISTAKES)
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

export function refreshExecutionMistakes() {
  cache = null;
  return load();
}

export default function useExecutionMistakes() {
  const [list, setList] = useState(cache || EXECUTION_MISTAKES);

  useEffect(() => {
    listeners.add(setList);
    if (!cache) load();
    return () => listeners.delete(setList);
  }, []);

  return list;
}

/**
 * Label of a stored mistake key: the user's list first, then the built-in defaults,
 * then the key itself (a mistake deleted from Setup still shows on old trades).
 */
export function mistakeLabel(list, key) {
  return (
    list.find((m) => m.key === key)?.label ||
    EXECUTION_MISTAKES.find((m) => m.key === key)?.label ||
    key
  );
}
