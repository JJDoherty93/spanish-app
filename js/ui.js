// ============================================================================
//  UI — renders the three screens and wires up interactions.
//
//  Screens: Hoy (today/home), Aprender (units -> unit detail), Repasar (SRS
//  flashcards). app.js owns navigation and passes a `nav` object in.
//
//  Content is trusted static data from data.js, so innerHTML is fine here.
// ============================================================================

import { UNITS, ALL_WORDS, unitById } from './data.js';
import { say, saySlow } from './audio.js';
import * as store from './storage.js';

// --- tiny helpers -----------------------------------------------------------

/** Build a DOM node from an HTML string. */
function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/** Escape text used inside attributes / when unsure. */
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * A pair of pronunciation buttons (normal + slow) for a Spanish string.
 * Returns a DOM node.
 */
function speakerButtons(text) {
  const wrap = h(`<span class="speak"></span>`);
  const normal = h(`<button class="speak-btn" aria-label="Play pronunciation">🔊</button>`);
  const slow = h(`<button class="speak-btn speak-btn--slow" aria-label="Play slowly to mimic">🐢</button>`);
  normal.addEventListener('click', (e) => { e.stopPropagation(); say(text); });
  slow.addEventListener('click', (e) => { e.stopPropagation(); saySlow(text); });
  wrap.append(normal, slow);
  return wrap;
}

// ---------------------------------------------------------------- HOY (home)

export function renderHoy(root, nav) {
  root.innerHTML = '';

  const streak = store.getStreak();
  const allIds = ALL_WORDS.map((w) => w.id);
  const dueCount = store.dueWordIds(allIds).length;
  const started = store.startedUnits();

  // Next unit to continue = first not-yet-started unit, else last started.
  const nextUnit =
    UNITS.find((u) => !started.includes(u.id)) ||
    unitById[started[started.length - 1]] ||
    UNITS[0];

  const view = h(`
    <div class="hoy">
      <section class="card streak-card">
        <div class="streak-flame">🔥</div>
        <div>
          <div class="streak-count">${streak.count}</div>
          <div class="streak-label">day streak${streak.count === 1 ? '' : ''}</div>
        </div>
      </section>

      <section class="card review-card">
        <h2>Today's review</h2>
        <p class="review-due">
          ${dueCount > 0
            ? `<strong>${dueCount}</strong> word${dueCount === 1 ? '' : 's'} ready to review`
            : `Nothing due right now — great job!`}
        </p>
        <button class="btn btn--primary" id="go-review" ${dueCount ? '' : 'disabled'}>
          ${dueCount ? 'Start review' : 'All caught up'}
        </button>
      </section>

      <section class="card continue-card">
        <h2>Keep learning</h2>
        <p class="continue-name">${esc(nextUnit.title)}</p>
        <p class="continue-sub">${esc(nextUnit.subtitle)}</p>
        <button class="btn" id="go-unit">Open lesson →</button>
      </section>

      <p class="hoy-tip">Tip: <strong>Share → Add to Home Screen</strong> to install this as an app.</p>
    </div>
  `);

  view.querySelector('#go-review').addEventListener('click', () => nav.go('repasar'));
  view.querySelector('#go-unit').addEventListener('click', () => nav.openUnit(nextUnit.id));
  root.append(view);
}

// ------------------------------------------------------------ APRENDER (list)

export function renderAprender(root, nav) {
  root.innerHTML = '';
  const started = store.startedUnits();

  const list = h(`<div class="unit-list"></div>`);
  UNITS.forEach((unit, i) => {
    const isStarted = started.includes(unit.id);
    const card = h(`
      <button class="unit-item">
        <span class="unit-num">${i + 1}</span>
        <span class="unit-text">
          <span class="unit-title">${esc(unit.title)}</span>
          <span class="unit-sub">${esc(unit.subtitle)}</span>
        </span>
        <span class="unit-badge">${isStarted ? '✓' : ''}</span>
      </button>
    `);
    card.addEventListener('click', () => nav.openUnit(unit.id));
    list.append(card);
  });

  const wrap = h(`<div class="aprender"><h2 class="screen-h2">Lessons</h2></div>`);
  wrap.append(list);
  root.append(wrap);
}

// ------------------------------------------------------------ UNIT DETAIL

export function renderUnit(root, unitId, nav) {
  root.innerHTML = '';
  const unit = unitById[unitId];
  if (!unit) { renderAprender(root, nav); return; }

  // Opening a unit seeds its vocab into the review deck.
  store.markUnitStarted(unit.id);
  store.seedWords(unit.vocab.map((w) => w.id));

  const view = h(`
    <div class="unit-detail">
      <button class="back-link" id="back">← Lessons</button>
      <h2 class="unit-h2">${esc(unit.title)}</h2>
      <p class="unit-h2-sub">${esc(unit.subtitle)}</p>

      <section class="card grammar-card">
        <h3 class="grammar-title">📖 ${esc(unit.grammar.title)}</h3>
        <p class="grammar-body">${esc(unit.grammar.body).replace(/\n/g, '<br>')}</p>
      </section>

      <h3 class="section-label">Vocabulary</h3>
      <div class="vocab-list"></div>

      <h3 class="section-label">Build the sentence</h3>
      <div class="sentence-list"></div>
    </div>
  `);

  view.querySelector('#back').addEventListener('click', () => nav.go('aprender'));

  // Vocab rows
  const vList = view.querySelector('.vocab-list');
  unit.vocab.forEach((w) => {
    const row = h(`
      <div class="vocab-row">
        <div class="vocab-main">
          <div class="vocab-es">${esc(w.es)}</div>
          <div class="vocab-en">${esc(w.en)}</div>
        </div>
        <div class="vocab-example">
          <span class="vocab-ex-es">${esc(w.example)}</span>
          <span class="vocab-ex-en">${esc(w.exampleEn)}</span>
          ${w.note ? `<span class="vocab-note">${esc(w.note)}</span>` : ''}
        </div>
      </div>
    `);
    row.querySelector('.vocab-main').prepend(); // no-op keep structure
    row.querySelector('.vocab-main').append(speakerButtons(w.es));
    vList.append(row);
  });

  // Sentence builders
  const sList = view.querySelector('.sentence-list');
  unit.sentences.forEach((s) => sList.append(buildSentence(s)));

  root.append(view);
}

/** One tap-the-tiles sentence-builder exercise. */
function buildSentence(s) {
  const answer = s.answer;
  const tiles = shuffle([...answer, ...(s.distractors || [])]);
  let picked = []; // array of {word, tileEl}

  const card = h(`
    <div class="card sentence-card">
      <p class="sentence-prompt">${esc(s.promptEn)}</p>
      <div class="answer-slots" aria-label="Your sentence"></div>
      <div class="tile-tray"></div>
      <div class="sentence-foot">
        <button class="btn btn--small check-btn">Check</button>
        <button class="btn btn--small btn--ghost reset-btn">Reset</button>
        <span class="sentence-result" aria-live="polite"></span>
      </div>
      ${s.note ? `<p class="sentence-note" hidden>💡 ${esc(s.note)}</p>` : ''}
    </div>
  `);

  const slots = card.querySelector('.answer-slots');
  const tray = card.querySelector('.tile-tray');
  const result = card.querySelector('.sentence-result');
  const note = card.querySelector('.sentence-note');

  function renderSlots() {
    slots.innerHTML = '';
    picked.forEach((p, idx) => {
      const t = h(`<button class="tile tile--picked">${esc(p.word)}</button>`);
      t.addEventListener('click', () => {
        // send it back to the tray
        p.tileEl.disabled = false;
        picked.splice(idx, 1);
        renderSlots();
        result.textContent = '';
        result.className = 'sentence-result';
      });
      slots.append(t);
    });
  }

  tiles.forEach((word) => {
    const tileEl = h(`<button class="tile">${esc(word)}</button>`);
    tileEl.addEventListener('click', () => {
      if (tileEl.disabled) return;
      tileEl.disabled = true;
      picked.push({ word, tileEl });
      renderSlots();
      result.textContent = '';
      result.className = 'sentence-result';
    });
    tray.append(tileEl);
  });

  card.querySelector('.check-btn').addEventListener('click', () => {
    const attempt = picked.map((p) => p.word).join(' ');
    const correct = attempt === answer.join(' ');
    if (correct) {
      result.textContent = '✓ ¡Correcto!';
      result.className = 'sentence-result is-ok';
      say(answer.join(' '));           // hear the finished sentence
      if (note) note.hidden = true;
    } else {
      result.textContent = '✗ Not quite — try again';
      result.className = 'sentence-result is-bad';
      if (note) note.hidden = false;   // reveal the hint to help
    }
  });

  card.querySelector('.reset-btn').addEventListener('click', () => {
    picked = [];
    tray.querySelectorAll('.tile').forEach((t) => (t.disabled = false));
    renderSlots();
    result.textContent = '';
    result.className = 'sentence-result';
    if (note) note.hidden = true;
  });

  renderSlots();
  return card;
}

// ------------------------------------------------------------ REPASAR (SRS)

export function renderRepasar(root, nav) {
  root.innerHTML = '';

  const allIds = ALL_WORDS.map((w) => w.id);
  const queue = shuffle(store.dueWordIds(allIds));

  if (queue.length === 0) {
    root.append(h(`
      <div class="repasar-empty">
        <div class="big-emoji">🎉</div>
        <h2>Nothing to review!</h2>
        <p>You've reviewed everything that's due. Open a lesson to learn new
           words, or come back later — spaced repetition brings them back on
           schedule.</p>
        <button class="btn btn--primary" id="to-lessons">Go to lessons</button>
      </div>
    `));
    root.querySelector('#to-lessons').addEventListener('click', () => nav.go('aprender'));
    return;
  }

  const total = queue.length;
  let index = 0;
  let correctCount = 0;

  const stage = h(`<div class="repasar"></div>`);
  root.append(stage);
  showCard();

  function showCard() {
    if (index >= queue.length) return finish();

    const word = ALL_WORDS.find((w) => w.id === queue[index]);
    const doneSoFar = index;
    const pct = Math.round((doneSoFar / total) * 100);

    stage.innerHTML = '';
    const view = h(`
      <div class="flash">
        <div class="flash-progress"><span style="width:${pct}%"></span></div>
        <div class="flash-count">${index + 1} / ${total}</div>

        <div class="flashcard" id="flashcard">
          <div class="flash-front">
            <div class="flash-es">${esc(word.es)}</div>
            <div class="flash-hint">tap to reveal</div>
          </div>
          <div class="flash-back" hidden>
            <div class="flash-en">${esc(word.en)}</div>
            <div class="flash-ex-es">${esc(word.example)}</div>
            <div class="flash-ex-en">${esc(word.exampleEn)}</div>
          </div>
        </div>

        <div class="flash-audio"></div>

        <div class="flash-grade" hidden>
          <button class="btn btn--bad grade-miss">Missed it</button>
          <button class="btn btn--ok grade-got">Got it</button>
        </div>
      </div>
    `);

    view.querySelector('.flash-audio').append(speakerButtons(word.es));

    const cardEl = view.querySelector('#flashcard');
    const back = view.querySelector('.flash-back');
    const front = view.querySelector('.flash-front');
    const grade = view.querySelector('.flash-grade');

    let flipped = false;
    cardEl.addEventListener('click', () => {
      if (flipped) return;
      flipped = true;
      front.hidden = true;
      back.hidden = false;
      grade.hidden = false;
      say(word.es); // hear it on reveal
    });

    view.querySelector('.grade-miss').addEventListener('click', () => answer(false, word.id));
    view.querySelector('.grade-got').addEventListener('click', () => answer(true, word.id));

    stage.append(view);
  }

  function answer(correct, wordId) {
    store.gradeWord(wordId, correct);
    if (correct) correctCount++;
    index++;
    showCard();
  }

  function finish() {
    store.touchStreak(); // completing a session counts toward the streak
    const streak = store.getStreak();
    stage.innerHTML = '';
    stage.append(h(`
      <div class="repasar-empty">
        <div class="big-emoji">✅</div>
        <h2>Session done!</h2>
        <p>You got <strong>${correctCount} / ${total}</strong> right.
           🔥 ${streak.count}-day streak.</p>
        <button class="btn btn--primary" id="again">Review again</button>
        <button class="btn btn--ghost" id="home">Back to Hoy</button>
      </div>
    `));
    stage.querySelector('#again').addEventListener('click', () => nav.go('repasar'));
    stage.querySelector('#home').addEventListener('click', () => nav.go('hoy'));
  }
}

// ------------------------------------------------------------ TAB BAR

const TABS = [
  { id: 'hoy', label: 'Hoy', icon: '🏠' },
  { id: 'aprender', label: 'Aprender', icon: '📚' },
  { id: 'repasar', label: 'Repasar', icon: '🔁' },
];

export function renderTabbar(root, activeId, nav) {
  root.innerHTML = '';
  TABS.forEach((t) => {
    const btn = h(`
      <button class="tab ${t.id === activeId ? 'is-active' : ''}">
        <span class="tab-icon">${t.icon}</span>
        <span class="tab-label">${t.label}</span>
      </button>
    `);
    btn.addEventListener('click', () => nav.go(t.id));
    root.append(btn);
  });
}
