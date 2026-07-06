// ============================================================================
//  AUDIO — pronunciation via the Web Speech API (speechSynthesis).
//
//  No audio files: the phone/browser reads the Spanish text aloud with a
//  Spanish voice. Free, offline once the OS voice is installed, and built into
//  iOS Safari.
//
//  iOS quirks handled here:
//   • Voices load asynchronously — we listen for `voiceschanged`.
//   • Speech must start from a user gesture — every call here is behind a tap,
//     so that's satisfied naturally.
//   • If no Spanish voice exists we still set lang='es-ES' and fire a one-time
//     hint via the onNoVoice callback.
// ============================================================================

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

let spanishVoice = null;
let warnedNoVoice = false;
let onNoVoice = null; // set by app.js to surface a toast once

/** Pick the best available Spanish voice (prefer es-ES, then any es-*). */
function pickVoice() {
  if (!synth) return null;
  const voices = synth.getVoices();
  if (!voices.length) return null;
  spanishVoice =
    voices.find((v) => /^es[-_]ES/i.test(v.lang)) ||
    voices.find((v) => /^es[-_]419/i.test(v.lang)) ||
    voices.find((v) => /^es[-_]MX/i.test(v.lang)) ||
    voices.find((v) => /^es/i.test(v.lang)) ||
    null;
  return spanishVoice;
}

/** Call once at startup. Resolves voices now and on the async `voiceschanged`. */
export function initAudio(noVoiceCallback) {
  onNoVoice = noVoiceCallback || null;
  if (!synth) return;
  pickVoice();
  // Safari/Chrome fire this when the voice list finishes loading.
  synth.addEventListener?.('voiceschanged', pickVoice);
}

export function speechSupported() {
  return !!synth;
}

/**
 * Speak Spanish text.
 * @param {string} text
 * @param {{ rate?: number }} [opts]  rate ~1.0 normal, ~0.6 slow-mimic.
 */
export function speak(text, opts = {}) {
  if (!synth || !text) return;
  // Re-pick in case voices only just became available.
  if (!spanishVoice) pickVoice();

  // Cancel anything mid-flight so rapid taps don't queue up / overlap.
  synth.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  if (spanishVoice) utter.voice = spanishVoice;
  utter.rate = opts.rate ?? 1.0;
  utter.pitch = 1.0;

  if (!spanishVoice && !warnedNoVoice) {
    warnedNoVoice = true;
    onNoVoice?.();
  }

  synth.speak(utter);
}

/** Convenience: normal speed. */
export const say = (text) => speak(text, { rate: 1.0 });
/** Convenience: slow, for mimicking sounds. */
export const saySlow = (text) => speak(text, { rate: 0.6 });
