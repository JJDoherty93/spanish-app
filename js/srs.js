// ============================================================================
//  SRS — spaced repetition (Leitner boxes). PURE functions only.
//
//  A card lives in a "box" 1..5. Higher box = you know it better = longer wait
//  before it comes back. Get it right, it moves up a box; get it wrong, it
//  drops to box 1 and you see it again today.
//
//  This file knows nothing about localStorage or the DOM — it just transforms
//  { box, due } state given a grade and today's date. storage.js persists it.
// ============================================================================

// Days to wait after answering correctly, indexed by the box you land in.
// box 1 -> see again today (0), box 2 -> tomorrow, ... box 5 -> 16 days.
export const BOX_INTERVALS = [0, 0, 1, 3, 7, 16];
export const MAX_BOX = 5;

/** Today's date as a YYYY-MM-DD string (local time). */
export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Add N days to a YYYY-MM-DD key, returning a new YYYY-MM-DD key. */
export function addDays(key, days) {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayKey(dt);
}

/** A brand-new card: box 1, due today. */
export function newCard(today = todayKey()) {
  return { box: 1, due: today };
}

/** Is this card due for review on `today`? (missing state = yes, it's new.) */
export function isDue(card, today = todayKey()) {
  if (!card) return true;
  return card.due <= today;
}

/**
 * Apply a grade to a card and return the NEW card state.
 * @param {{box:number,due:string}} card
 * @param {boolean} correct  true = "Got it", false = "Missed it"
 * @param {string} today     YYYY-MM-DD
 */
export function grade(card, correct, today = todayKey()) {
  const current = card || newCard(today);
  let box;
  if (correct) {
    box = Math.min(current.box + 1, MAX_BOX);
  } else {
    box = 1; // back to the start
  }
  const due = addDays(today, BOX_INTERVALS[box]);
  return { box, due };
}
