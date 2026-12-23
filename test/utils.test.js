import { test } from "node:test";
import assert from "node:assert/strict";
import { tradeDay, formatTradeDate } from "../src/utils/tradeTime.js";
import { incompleteTrades, missingFields } from "../src/utils/incompleteTrades.js";
import { localizeContent, englishFormState, englishPayload } from "../src/utils/localizedContent.js";
import { LESSON_CARDS, LESSONS_VIDEO, withLessonsVideo } from "../src/content/journalLessons.js";

// Run with TZ=America/Argentina/Buenos_Aires (see package.json): the day of a
// trade must not move when the browser is in another zone than New York.
test("tradeDay keeps the stored NY day for evening trades", () => {
  assert.equal(tradeDay("2026-12-16T21:07"), "2026-12-16");
  assert.equal(tradeDay("2026-12-08T22:18"), "2026-12-08");
  assert.equal(tradeDay(new Date(2026, 11, 16)), "2026-12-16");
  assert.equal(tradeDay(""), "");
});

test("formatTradeDate shows the stored wall clock", () => {
  assert.equal(formatTradeDate("2026-12-16T19:07", "en-US"), "12/16/2026, 07:07 PM");
  assert.equal(formatTradeDate("2026-12-16T19:07", "en-US", { year: false }), "12/16, 07:07 PM");
  assert.equal(formatTradeDate(null, "en-US"), "—");
});

test("missingFields names each gap and the wizard step to fill it", () => {
  const base = { exit_date: "2026-12-16T19:21", strategy_type: "Mica", pattern: "Sweep", daily_bias: "Bearish", stop_loss: 26609.75, emotional_state_pre: "Calm" };
  assert.deepEqual(missingFields(base), []);
  assert.deepEqual(missingFields({ ...base, pattern: "A completar" }).map((m) => m.step), [0]);
  assert.deepEqual(missingFields({ ...base, strategy_type: "TopstepX Import", stop_loss: 0, daily_bias: "", emotional_state_pre: "N/A" }).map((m) => m.key), ["setup", "bias", "stop", "psych"]);
  assert.deepEqual(missingFields({ ...base, exit_date: null, stop_loss: 0 }), []); // open trades are not listed
  const list = incompleteTrades([{ ...base, _id: 1, entry_date: "2026-12-01T10:00", stop_loss: 0 }, { ...base, _id: 2, entry_date: "2026-12-10T10:00", stop_loss: 0 }, { ...base, _id: 3 }]);
  assert.deepEqual(list.map((x) => x.trade._id), [2, 1]); // newest first
});

test("localizeContent uses the English text only where there is one", () => {
  const doc = { title: "Liquidez", description: "Texto", items: ["a"], en: { title: "Liquidity", description: "", items: [] } };
  assert.equal(localizeContent(doc, "es"), doc);
  const en = localizeContent(doc, "en");
  assert.equal(en.title, "Liquidity");
  assert.equal(en.description, "Texto");
  assert.deepEqual(en.items, ["a"]);
});

test("English form state round-trips list fields one per line", () => {
  const state = englishFormState({ en: { title: "T", items: ["one", "two"] } }, ["title", "items", "note"]);
  assert.deepEqual(state, { title: "T", items: "one\ntwo", note: "" });
  assert.deepEqual(englishPayload({ ...state, items: "one\n\n two " }, ["items"]), { title: "T", items: ["one", "two"], note: "" });
});

test("the lessons video is added once to the reference list", () => {
  assert.deepEqual(withLessonsVideo([]), [LESSONS_VIDEO]);
  const loaded = [{ _id: 1, url: "https://youtu.be/n150qHpcpyo?si=x" }, { _id: 2 }];
  assert.equal(withLessonsVideo(loaded), loaded);
});

test("every lesson has its English version", () => {
  for (const c of LESSON_CARDS) assert.equal(c.en.items.length, c.items.length);
});
