// ============================================================================
//  STORAGE — localStorage persistence (per-device, no backend).
//
//  Keys:
//    srs:<wordId>     JSON { box, due }          one per learned vocab card
//    unit-started     JSON [unitId, ...]         units the user has opened/learned
//    streak           JSON { count, lastDate }   daily review streak
//
//  Everything lives under this origin's localStorage. Clearing Safari data
//  wipes progress — expected with no backend / no sync.
// ============================================================================

import { newCard, isDue, grade as gradeCard, todayKey } from './srs.js';

const SRS_PREFIX = 'srs:';
const STARTED_KEY = 'unit-started';
const STREAK_KEY = 'streak';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / private mode — silently ignore, app still works in-memory-ish */
  }
}

// --- SRS card state ---------------------------------------------------------

export function getCard(wordId) {
  return read(SRS_PREFIX + wordId, null);
}

export function saveCard(wordId, card) {
  write(SRS_PREFIX + wordId, card);
}

/** Has this word ever been added to the review deck? */
export function isSeeded(wordId) {
  return getCard(wordId) != null;
}

/** Seed a word into the deck (box 1, due today) if it isn't already there. */
export function seedWord(wordId) {
  if (!isSeeded(wordId)) saveCard(wordId, newCard());
}

/** Seed every word in a list (used when a unit is opened). */
export function seedWords(wordIds) {
  wordIds.forEach(seedWord);
}

/** Grade a card ("Got it" / "Missed it") and persist the new state. */
export function gradeWord(wordId, correct) {
  const next = gradeCard(getCard(wordId), correct);
  saveCard(wordId, next);
  return next;
}

/**
 * From a list of word ids, return those currently due for review.
 * Only considers SEEDED words (ones the user has started a unit for).
 */
export function dueWordIds(wordIds, today = todayKey()) {
  return wordIds.filter((id) => {
    const card = getCard(id);
    return card != null && isDue(card, today);
  });
}

// --- Unit progress ----------------------------------------------------------

export function startedUnits() {
  return read(STARTED_KEY, []);
}
export function isUnitStarted(unitId) {
  return startedUnits().includes(unitId);
}
export function markUnitStarted(unitId) {
  const list = startedUnits();
  if (!list.includes(unitId)) {
    list.push(unitId);
    write(STARTED_KEY, list);
  }
}

// --- Streak -----------------------------------------------------------------

export function getStreak() {
  return read(STREAK_KEY, { count: 0, lastDate: null });
}

/**
 * Record that the user did a review today, updating the streak.
 *  • same day again -> unchanged
 *  • yesterday      -> +1
 *  • older / never  -> reset to 1
 */
export function touchStreak(today = todayKey()) {
  const s = getStreak();
  if (s.lastDate === today) return s;

  const yesterday = (() => {
    const [y, m, d] = today.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() - 1);
    return todayKey(dt);
  })();

  const count = s.lastDate === yesterday ? s.count + 1 : 1;
  const next = { count, lastDate: today };
  write(STREAK_KEY, next);
  return next;
}
