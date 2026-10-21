/*
  Guest Speaker Arcade — behaviour.
  All session content lives in sessions.js; nothing here needs editing to add a session.
*/
(function () {
  const KEY = 'gsa-progress-v1';
  const GAMES = [
    { key: 'quiz', name: 'Quick Quiz', unit: 'questions', hue: 290 },
    { key: 'match', name: 'Match the Terms', unit: 'pairs', hue: 30 },
    { key: 'tf', name: 'True or False', unit: 'statements', hue: 185 }
  ];

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fresh = () => ({ i: 0, picked: null, score: 0, done: false });
  const freshMatch = n => ({ sel: null, matched: {}, missed: {}, wrong: null, mistakes: 0, order: shuffle([...Array(n).keys()]), done: false, msg: '', msgOk: true });
  const verdict = r => r === 1 ? 'Perfect run. You nailed this session.' : r >= 0.7 ? "Solid. You've got the key ideas." : 'Worth another go. Skim the cheat sheet first.';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const sessions = window.ARCADE_SESSIONS || [];
  const state = { active: null, game: 'quiz', progress: {}, quiz: fresh(), tf: fresh(), match: freshMatch(0) };
  let wrongTimer;

  const $counter = document.getElementById('counter');
  const $tabs = document.getElementById('tabs');
  const $main = document.getElementById('main');

  /* ---------- State ---------- */

  function set(patch) { Object.assign(state, patch); render(); }

  function latestId() {
    const live = sessions.filter(s => s.status === 'live');
    return (live.length ? live[live.length - 1] : sessions[0] || {}).id;
  }
  const cur = () => sessions.find(s => s.id === state.active) || {};
  const data = g => cur().games?.[g] || [];
  const isCleared = (sid, g) => !!state.progress[`${sid}-${g}`]?.cleared;

  function openSession(id) {
    const s = sessions.find(x => x.id === id);
    clearTimeout(wrongTimer);
    set({ active: id, game: 'quiz', quiz: fresh(), tf: fresh(), match: freshMatch(s?.games?.match?.length || 0) });
  }

  function openGame(g) {
    clearTimeout(wrongTimer);
    set({ game: g, [g]: g === 'match' ? freshMatch(data('match').length) : fresh() });
  }

  function clearGame(g, score, total) {
    const k = `${state.active}-${g}`;
    const prev = state.progress[k];
    state.progress = { ...state.progress, [k]: { cleared: true, score: Math.max(score, prev?.score || 0), total } };
    try { localStorage.setItem(KEY, JSON.stringify(state.progress)); } catch (e) {}
  }

  function pick(g, val) {
    const s = state[g]; if (s.picked !== null) return;
    const item = data(g)[s.i];
    set({ [g]: { ...s, picked: val, score: s.score + (val === item.answer ? 1 : 0) } });
  }

  function next(g) {
    const s = state[g], n = data(g).length;
    if (s.i + 1 >= n) { clearGame(g, s.score, n); set({ [g]: { ...s, done: true } }); }
    else set({ [g]: { ...s, i: s.i + 1, picked: null } });
  }

  function pickTerm(i) {
    const m = state.match; if (m.matched[i]) return;
    set({ match: { ...m, sel: m.sel === i ? null : i, msg: '' } });
  }

  function pickDef(idx) {
    const m = state.match, P = data('match');
    if (m.matched[idx]) return;
    if (m.sel === null) { set({ match: { ...m, msg: 'Pick a term first.', msgOk: false } }); return; }
    if (m.sel === idx) {
      const matched = { ...m.matched, [idx]: true };
      const done = Object.keys(matched).length === P.length;
      if (done) clearGame('match', P.length - Object.keys(m.missed).length, P.length);
      set({ match: { ...m, matched, sel: null, wrong: null, msg: `${P[idx].term}: ${P[idx].def}.`, msgOk: true, done } });
    } else {
      clearTimeout(wrongTimer);
      set({ match: { ...m, wrong: idx, mistakes: m.mistakes + 1, missed: { ...m.missed, [m.sel]: true }, msg: `That's not ${P[m.sel].term}. Try another one.`, msgOk: false } });
      wrongTimer = setTimeout(() => set({ match: { ...state.match, wrong: null } }), 700);
    }
  }

  function resetAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state.progress = {};
    openSession(state.active);
  }

  /* ---------- Views ---------- */

  function counterView() {
    const live = sessions.filter(s => s.status === 'live');
    const total = live.length * GAMES.length;
    const done = live.reduce((n, s) => n + GAMES.filter(g => isCleared(s.id, g.key)).length, 0);
    const segs = Array.from({ length: Math.max(total, 1) }, (_, i) => `<div class="seg${i < done ? ' on' : ''}"></div>`).join('');
    return `
      <div class="counter-label">
        <div class="eyebrow">Games cleared</div>
        <div class="segs" aria-hidden="true">${segs}</div>
      </div>
      <div class="counter-num">${done}<span>/${total}</span></div>`;
  }

  function tabsView() {
    return sessions.map(s => {
      const live = s.status === 'live', active = s.id === state.active;
      const n = GAMES.filter(g => isCleared(s.id, g.key)).length;
      const meta = live ? (n === GAMES.length ? 'All cleared ✓' : `${n}/${GAMES.length} cleared`) : (s.date || 'Date TBA');
      return `<button type="button" class="tab${live ? '' : ' soon'}${active ? ' active' : ''}" data-act="tab" data-arg="${esc(s.id)}" aria-pressed="${active}">
        <span class="tab-label">Session ${esc(s.id)}</span>
        <span class="tab-sub">${live ? esc(s.title) : 'Coming soon'}</span>
        <span class="tab-meta">${esc(meta)}</span>
      </button>`;
    }).join('');
  }

  function gameCardsView() {
    return GAMES.map((g, i) => {
      const p = state.progress[`${state.active}-${g.key}`], active = state.game === g.key;
      const status = p?.cleared ? `Best ${p.score}/${p.total}` : `${data(g.key).length} ${g.unit}`;
      return `<button type="button" class="game-card${active ? ' active' : ''}" style="--hue:${g.hue}" data-act="game" data-arg="${g.key}" aria-pressed="${active}">
        <div class="game-card-top">
          <span class="game-num">0${i + 1}</span>
          ${p?.cleared ? '<span class="check" aria-label="Cleared">✓</span>' : ''}
        </div>
        <span class="game-name">${g.name}</span>
        <span class="game-status">${esc(status)}</span>
      </button>`;
    }).join('');
  }

  function feedbackView(ok, why, act, label) {
    return `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status">
      <div class="feedback-text">
        <div class="feedback-title">${ok ? 'Correct!' : 'Not quite.'}</div>
        <div class="feedback-why">${esc(why)}</div>
      </div>
      <button type="button" class="btn" data-act="${act}">${label}</button>
    </div>`;
  }

  const answerClass = (isAnswer, isPicked, answered) => !answered ? '' : isAnswer ? ' right' : isPicked ? ' wrong' : ' dim';

  function quizView() {
    const Q = data('quiz'), s = state.quiz, q = Q[s.i] || { options: [] }, answered = s.picked !== null;
    const bar = Q.length ? ((s.i + (answered ? 1 : 0)) / Q.length) * 100 : 0;
    const options = q.options.map((o, i) =>
      `<button type="button" class="option${answerClass(i === q.answer, i === s.picked, answered)}" data-act="quiz-pick" data-arg="${i}"${answered ? ' aria-disabled="true"' : ''}>
        <span class="letter">${'ABCDEF'[i]}</span><span>${esc(o)}</span>
      </button>`).join('');
    return `<div class="game${answered ? ' answered' : ''}">
      <div class="game-head"><span class="mono-label">Question ${Math.min(s.i + 1, Q.length)} of ${Q.length}</span><strong>Score ${s.score}</strong></div>
      <div class="bar"><div style="width:${bar}%;background:var(--violet)"></div></div>
      <h3 class="question">${esc(q.q)}</h3>
      <div class="stack">${options}</div>
      ${answered ? feedbackView(s.picked === q.answer, q.why, 'quiz-next', s.i + 1 >= Q.length ? 'See results' : 'Next question') : ''}
    </div>`;
  }

  function tfView() {
    const T = data('tf'), s = state.tf, t = T[s.i] || {}, answered = s.picked !== null;
    const bar = T.length ? ((s.i + (answered ? 1 : 0)) / T.length) * 100 : 0;
    const buttons = [true, false].map(v =>
      `<button type="button" class="tf-btn${answerClass(v === t.answer, v === s.picked, answered)}" data-act="tf-pick" data-arg="${v}"${answered ? ' aria-disabled="true"' : ''}>${v ? 'True' : 'False'}</button>`).join('');
    return `<div class="game${answered ? ' answered' : ''}">
      <div class="game-head"><span class="mono-label">Statement ${Math.min(s.i + 1, T.length)} of ${T.length}</span><strong>Score ${s.score}</strong></div>
      <div class="bar"><div style="width:${bar}%;background:var(--teal)"></div></div>
      <div class="statement-box"><h3 class="statement">“${esc(t.statement)}”</h3></div>
      <div class="tf-row">${buttons}</div>
      ${answered ? feedbackView(s.picked === t.answer, t.why, 'tf-next', s.i + 1 >= T.length ? 'See results' : 'Next statement') : ''}
    </div>`;
  }

  function matchView() {
    const P = data('match'), m = state.match;
    const terms = P.map((p, i) => {
      const cls = m.matched[i] ? ' done' : m.sel === i ? ' sel' : '';
      return `<button type="button" class="term${cls}" data-act="term" data-arg="${i}" aria-pressed="${m.sel === i}">${esc(p.term)}</button>`;
    }).join('');
    const defs = m.order.filter(i => P[i]).map(i => {
      const done = !!m.matched[i], cls = done ? ' done' : m.wrong === i ? ' wrong' : '';
      return `<button type="button" class="def${cls}" data-act="def" data-arg="${i}">
        <span>${esc(P[i].def)}</span>${done ? `<span class="def-tag">${esc(P[i].term)}</span>` : ''}
      </button>`;
    }).join('');
    return `<div class="game">
      <div class="game-head"><span class="mono-label">${Object.keys(m.matched).length} of ${P.length} matched</span><strong>Mistakes ${m.mistakes}</strong></div>
      <h3 class="question">Pick a term, then tap its meaning.</h3>
      <div class="terms">${terms}</div>
      <div class="defs">${defs}</div>
      <div class="match-msg${m.msgOk ? '' : ' bad'}" role="status">${esc(m.msg)}</div>
    </div>`;
  }

  function resultsView() {
    const g = state.game;
    let r;
    if (g === 'quiz') r = { score: state.quiz.score, total: data('quiz').length, label: 'questions right' };
    if (g === 'tf') r = { score: state.tf.score, total: data('tf').length, label: 'statements right' };
    if (g === 'match') {
      const P = data('match'), m = state.match;
      r = { score: P.length - Object.keys(m.missed).length, total: P.length, label: `matched first try · ${m.mistakes} mistake${m.mistakes === 1 ? '' : 's'}` };
    }
    const gi = GAMES.findIndex(x => x.key === g), nextG = GAMES[(gi + 1) % GAMES.length];
    return `<div class="results">
      <span class="stamp">Game cleared</span>
      <div class="big-score">${r.score}<span>/${r.total}</span></div>
      <div class="result-label">${esc(r.label)}</div>
      <p class="result-msg">${verdict(r.total ? r.score / r.total : 0)}</p>
      <div class="result-actions">
        <button type="button" class="btn ghost" data-act="replay">Play again</button>
        <button type="button" class="btn" data-act="game" data-arg="${nextG.key}">Next: ${nextG.name}</button>
      </div>
    </div>`;
  }

  function liveView(s) {
    const g = state.game, done = state[g].done;
    const play = done ? resultsView() : g === 'quiz' ? quizView() : g === 'tf' ? tfView() : matchView();
    const recap = (s.recap || []).map((text, i) => `<li><span class="cheat-n">${i + 1}</span><span>${esc(text)}</span></li>`).join('');
    return `<div class="session">
      <div>
        <div class="mono-label">Session ${esc(s.id)} · ${esc(s.date)} · with ${esc(s.speaker)}</div>
        <h2 class="session-title">${esc(s.title)}</h2>
      </div>
      <div class="layout">
        <div class="play-col">
          <div class="game-cards">${gameCardsView()}</div>
          <div class="panel">${play}</div>
        </div>
        <aside class="cheat">
          <div class="mono-label">Cheat sheet</div>
          <h3>Key ideas from the session</h3>
          <ol>${recap}</ol>
        </aside>
      </div>
    </div>`;
  }

  function soonView(s) {
    return `<div class="soon-box">
      <div class="soon-dots" aria-hidden="true">
        <div style="border-radius:4px;background:var(--violet)"></div>
        <div style="border-radius:50%;background:var(--coral)"></div>
        <div style="border-radius:50%;background:var(--teal)"></div>
      </div>
      <div class="mono-label">Session ${esc(s.id)}</div>
      <h2 class="soon-title">Coming soon</h2>
      <p class="soon-text">The games for this session unlock after the talk. Meanwhile, keep your streak going on a live session.</p>
      <button type="button" class="btn" data-act="latest">Go to latest session</button>
    </div>`;
  }

  // Re-rendering replaces buttons, so remember which one had keyboard focus and restore it.
  const focusKey = el => el?.dataset?.act ? `${el.dataset.act}|${el.dataset.arg ?? ''}` : null;

  function render() {
    const key = focusKey(document.activeElement);
    const s = cur();
    $counter.innerHTML = counterView();
    $tabs.innerHTML = tabsView();
    $main.innerHTML = !s.id ? '' : s.status === 'live' ? liveView(s) : soonView(s);
    if (key) {
      const el = [...document.querySelectorAll('[data-act]')].find(b => focusKey(b) === key);
      el?.focus({ preventScroll: true });
    }
  }

  /* ---------- Events ---------- */

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const arg = el.dataset.arg;
    switch (el.dataset.act) {
      case 'tab': openSession(sessions.find(s => String(s.id) === arg)?.id); break;
      case 'game': openGame(arg); break;
      case 'replay': openGame(state.game); break;
      case 'quiz-pick': pick('quiz', Number(arg)); break;
      case 'quiz-next': next('quiz'); break;
      case 'tf-pick': pick('tf', arg === 'true'); break;
      case 'tf-next': next('tf'); break;
      case 'term': pickTerm(Number(arg)); break;
      case 'def': pickDef(Number(arg)); break;
      case 'latest': openSession(latestId()); break;
      case 'reset': resetAll(); break;
    }
  });

  try { state.progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  openSession(latestId());
})();
