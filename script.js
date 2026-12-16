/*
  Guest Speaker Arcade — behaviour.
  All session content lives in sessions.js; nothing here needs editing to add a session.

  Game types a session can use (set `type` on each game in sessions.js):
    quiz  — multiple choice:  items: [{ q, options: [..], answer: index, why }]
    pick  — scenario sorter:  choices: [{ label, sub }], items: [{ prompt, answer: index into choices, why }]
    order — put steps in order: steps: [{ text, tag }]   (listed in the correct order)
    match — pair terms:       pairs: [{ term, def }]
*/
(function () {
  const KEY = 'gsa-progress-v2';
  const HUES = [30, 185, 290, 140, 60, 330];

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const range = n => [...Array(n).keys()];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const starsFor = r => r >= 1 ? 3 : r >= 0.7 ? 2 : 1;
  const starsHtml = n => [0, 1, 2].map(i => `<span class="star${i < n ? '' : ' off'}">★</span>`).join('');
  const verdict = r => r >= 1 ? 'Perfect run. You nailed this one.' : r >= 0.7 ? "Solid. You've got the key ideas." : 'Worth another go. Skim the notes above first.';

  const sessions = window.ARCADE_SESSIONS || [];
  const state = { active: null, game: null, gs: null, progress: {} };
  let wrongTimer;
  const lastShown = { session: undefined, game: undefined };

  const $counter = document.getElementById('counter');
  const $tabs = document.getElementById('tabs');
  const $main = document.getElementById('main');

  /* ---------- State ---------- */

  const set = patch => { Object.assign(state, patch); render(); };
  const setGs = patch => set({ gs: { ...state.gs, ...patch } });
  const cur = () => sessions.find(s => s.id === state.active) || {};
  const games = s => (s && s.games) || [];
  const game = () => games(cur()).find(g => g.key === state.game) || {};
  const pKey = (sid, gk) => `${sid}-${gk}`;
  const prog = (sid, gk) => state.progress[pKey(sid, gk)];

  function latestId() {
    const live = sessions.filter(s => s.status === 'live');
    return (live.length ? live[live.length - 1] : sessions[0] || {}).id;
  }

  function freshState(g) {
    if (!g) return null;
    if (g.type === 'quiz') return { i: 0, picked: null, score: 0, done: false, order: range(g.items.length) };
    if (g.type === 'pick') return { i: 0, picked: null, score: 0, done: false, order: shuffle(range(g.items.length)) };
    if (g.type === 'order') return { placed: 0, mistakes: 0, wrong: null, msg: '', done: false, pool: shuffle(range(g.steps.length)) };
    if (g.type === 'match') return { sel: null, matched: {}, missed: {}, wrong: null, mistakes: 0, order: shuffle(range(g.pairs.length)), done: false, msg: '', msgOk: true };
    return null;
  }

  function openSession(id) {
    clearTimeout(wrongTimer);
    const s = sessions.find(x => x.id === id) || {};
    const g = games(s)[0];
    set({ active: id, game: g ? g.key : null, gs: freshState(g) });
  }

  function openGame(key, scroll) {
    clearTimeout(wrongTimer);
    set({ game: key, gs: freshState(games(cur()).find(g => g.key === key)) });
    if (scroll) document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearGame(score, total) {
    const k = pKey(state.active, state.game), prev = state.progress[k];
    state.progress = { ...state.progress, [k]: { cleared: true, score: Math.max(score, prev?.score || 0), total } };
    try { localStorage.setItem(KEY, JSON.stringify(state.progress)); } catch (e) {}
  }

  const result = () => {
    const g = game(), s = state.gs;
    if (g.type === 'quiz' || g.type === 'pick') return { score: s.score, total: g.items.length, label: 'right' };
    if (g.type === 'order') return { score: Math.max(0, g.steps.length - s.mistakes), total: g.steps.length, label: `${s.mistakes} wrong tap${s.mistakes === 1 ? '' : 's'}` };
    if (g.type === 'match') return { score: g.pairs.length - Object.keys(s.missed).length, total: g.pairs.length, label: `matched first try · ${s.mistakes} mistake${s.mistakes === 1 ? '' : 's'}` };
    return { score: 0, total: 0, label: '' };
  };

  /* quiz + pick share one flow */
  function answer(val) {
    const g = game(), s = state.gs; if (s.picked !== null) return;
    const item = g.items[s.order[s.i]];
    setGs({ picked: val, score: s.score + (val === item.answer ? 1 : 0) });
  }
  function nextItem() {
    const g = game(), s = state.gs;
    if (s.i + 1 >= g.items.length) { clearGame(s.score, g.items.length); setGs({ done: true }); }
    else setGs({ i: s.i + 1, picked: null });
  }

  function placeStep(idx) {
    const g = game(), s = state.gs;
    if (s.done || idx < s.placed) return;
    if (idx === s.placed) {
      const placed = s.placed + 1;
      if (placed === g.steps.length) { clearGame(Math.max(0, g.steps.length - s.mistakes), g.steps.length); setGs({ placed, wrong: null, msg: '', done: true }); }
      else setGs({ placed, wrong: null, msg: '' });
    } else {
      clearTimeout(wrongTimer);
      setGs({ mistakes: s.mistakes + 1, wrong: idx, msg: `Not yet. Something else comes before “${g.steps[idx].text}”.` });
      wrongTimer = setTimeout(() => state.gs && setGs({ wrong: null }), 600);
    }
  }

  function pickTerm(i) {
    const m = state.gs; if (m.matched[i]) return;
    setGs({ sel: m.sel === i ? null : i, msg: '' });
  }
  function pickDef(idx) {
    const m = state.gs, P = game().pairs;
    if (m.matched[idx]) return;
    if (m.sel === null) { setGs({ msg: 'Pick a term first.', msgOk: false }); return; }
    if (m.sel === idx) {
      const matched = { ...m.matched, [idx]: true };
      const done = Object.keys(matched).length === P.length;
      if (done) clearGame(P.length - Object.keys(m.missed).length, P.length);
      setGs({ matched, sel: null, wrong: null, msg: `${P[idx].term}: ${P[idx].def}.`, msgOk: true, done });
    } else {
      clearTimeout(wrongTimer);
      setGs({ wrong: idx, mistakes: m.mistakes + 1, missed: { ...m.missed, [m.sel]: true }, msg: `That's not ${P[m.sel].term}. Try another one.`, msgOk: false });
      wrongTimer = setTimeout(() => state.gs && setGs({ wrong: null }), 700);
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
    const all = live.flatMap(s => games(s).map(g => [s.id, g.key]));
    const done = all.filter(([sid, gk]) => prog(sid, gk)?.cleared).length;
    const stars = all.reduce((n, [sid, gk]) => { const p = prog(sid, gk); return n + (p?.cleared ? starsFor(p.score / p.total) : 0); }, 0);
    const segs = all.map((_, i) => `<div class="seg${i < done ? ' on' : ''}"></div>`).join('');
    return `
      <div class="counter-label">
        <div class="eyebrow">Games cleared · <span class="star">★</span> ${stars}</div>
        <div class="segs" aria-hidden="true">${segs}</div>
      </div>
      <div class="counter-num">${done}<span>/${all.length}</span></div>`;
  }

  function tabsView() {
    return sessions.map(s => {
      const live = s.status === 'live', active = s.id === state.active;
      const n = games(s).filter(g => prog(s.id, g.key)?.cleared).length, t = games(s).length;
      const meta = live ? (n === t ? 'All cleared ✓' : `${n}/${t} cleared`) : (s.date || 'Date TBA');
      return `<button type="button" class="tab${live ? '' : ' soon'}${active ? ' active' : ''}" data-act="tab" data-arg="${esc(s.id)}" aria-pressed="${active}">
        <span class="tab-label">Session ${esc(s.id)}</span>
        <span class="tab-sub">${live ? esc(s.title) : 'Coming soon'}</span>
        <span class="tab-meta">${esc(meta)}</span>
      </button>`;
    }).join('');
  }

  function gameCardsView(s) {
    return games(s).map((g, i) => {
      const p = prog(s.id, g.key), active = state.game === g.key;
      const status = p?.cleared ? `Best ${p.score}/${p.total}` : g.blurb || '';
      return `<button type="button" class="game-card${active ? ' active' : ''}" style="--hue:${HUES[i % HUES.length]}" data-act="game" data-arg="${esc(g.key)}" aria-pressed="${active}">
        <div class="game-card-top">
          <span class="game-tag">${esc(g.tag || '')}</span>
          <span class="card-stars" aria-label="${p?.cleared ? starsFor(p.score / p.total) : 0} of 3 stars">${starsHtml(p?.cleared ? starsFor(p.score / p.total) : 0)}</span>
        </div>
        <span class="game-name">${esc(g.name)}</span>
        <span class="game-status">${esc(status)}</span>
      </button>`;
    }).join('');
  }

  function feedbackView(ok, why, label, title) {
    return `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status">
      <div class="feedback-text">
        <div class="feedback-title">${title || (ok ? 'Correct!' : 'Not quite.')}</div>
        <div class="feedback-why">${esc(why)}</div>
      </div>
      <button type="button" class="btn" data-act="next">${label}</button>
    </div>`;
  }

  const answerClass = (isAnswer, isPicked, answered) => !answered ? '' : isAnswer ? ' right' : isPicked ? ' wrong' : ' dim';
  const head = (left, right) => `<div class="game-head"><span class="mono-label">${left}</span><strong>${right}</strong></div>`;
  const bar = (pct, hue) => `<div class="bar"><div style="width:${pct}%;background:oklch(0.72 0.15 ${hue})"></div></div>`;

  function quizView(g, s, hue) {
    const q = g.items[s.order[s.i]], answered = s.picked !== null, n = g.items.length;
    const options = q.options.map((o, i) =>
      `<button type="button" class="option${answerClass(i === q.answer, i === s.picked, answered)}" data-act="answer" data-arg="${i}"${answered ? ' aria-disabled="true"' : ''}>
        <span class="letter">${'ABCDEF'[i]}</span><span>${esc(o)}</span>
      </button>`).join('');
    return `<div class="game${answered ? ' answered' : ''}">
      ${head(`Question ${s.i + 1} of ${n}`, `Score ${s.score}`)}
      ${bar((s.i + (answered ? 1 : 0)) / n * 100, hue)}
      <h3 class="question">${esc(q.q)}</h3>
      <div class="stack">${options}</div>
      ${answered ? feedbackView(s.picked === q.answer, q.why, s.i + 1 >= n ? 'See results' : 'Next question') : ''}
    </div>`;
  }

  function pickView(g, s, hue) {
    const it = g.items[s.order[s.i]], answered = s.picked !== null, n = g.items.length, C = g.choices;
    const cols = C.length === 3 ? 3 : 2;
    const choices = C.map((c, i) =>
      `<button type="button" class="choice${answerClass(i === it.answer, i === s.picked, answered)}" data-act="answer" data-arg="${i}"${answered ? ' aria-disabled="true"' : ''}>
        <span class="choice-label">${esc(c.label)}</span>${c.sub ? `<span class="choice-sub">${esc(c.sub)}</span>` : ''}
      </button>`).join('');
    const ok = s.picked === it.answer;
    return `<div class="game${answered ? ' answered' : ''}">
      ${head(`Card ${s.i + 1} of ${n}`, `Score ${s.score}`)}
      ${bar((s.i + (answered ? 1 : 0)) / n * 100, hue)}
      <div class="scenario" style="--hue:${hue}"><span class="mono-label">${esc(g.cardLabel || 'Scenario')}</span><p>${esc(it.prompt)}</p></div>
      <div class="choices cols-${cols}">${choices}</div>
      ${answered ? feedbackView(ok, it.why, s.i + 1 >= n ? 'See results' : 'Next card', ok ? 'Correct!' : `It's ${C[it.answer].label}.`) : ''}
    </div>`;
  }

  function orderView(g, s, hue) {
    const n = g.steps.length;
    const left = n - s.placed;
    const track = g.steps.slice(0, s.placed).map((st, i) =>
      `<li class="filled"><span class="step-n">${i + 1}</span><span class="step-text">${esc(st.text)}</span>${st.tag ? `<span class="step-tag">${esc(st.tag)}</span>` : ''}</li>`).join('')
      + (left ? `<li class="empty"><span class="step-n">${s.placed + 1}</span><span class="step-text">Next step… (${left} left)</span></li>` : '');
    const pool = s.pool.filter(i => i >= s.placed).map(i =>
      `<button type="button" class="pool-btn${s.wrong === i ? ' wrong' : ''}" data-act="step" data-arg="${i}">${esc(g.steps[i].text)}</button>`).join('');
    return `<div class="game">
      ${head(`${s.placed} of ${n} placed`, `Wrong taps ${s.mistakes}`)}
      ${bar(s.placed / n * 100, hue)}
      <ol class="track" aria-live="polite">${track}</ol>
      <div class="match-msg bad" role="status">${esc(s.msg)}</div>
      <div class="pool">${pool}</div>
    </div>`;
  }

  function matchView(g, m) {
    const P = g.pairs;
    const terms = P.map((p, i) => {
      const cls = m.matched[i] ? ' done' : m.sel === i ? ' sel' : '';
      return `<button type="button" class="term${cls}" data-act="term" data-arg="${i}" aria-pressed="${m.sel === i}">${esc(p.term)}</button>`;
    }).join('');
    const defs = m.order.map(i => {
      const done = !!m.matched[i], cls = done ? ' done' : m.wrong === i ? ' wrong' : '';
      return `<button type="button" class="def${cls}" data-act="def" data-arg="${i}">
        <span>${esc(P[i].def)}</span>${done ? `<span class="def-tag">${esc(P[i].term)}</span>` : ''}
      </button>`;
    }).join('');
    return `<div class="game">
      ${head(`${Object.keys(m.matched).length} of ${P.length} matched`, `Mistakes ${m.mistakes}`)}
      <h3 class="question">Pick a term, then tap its meaning.</h3>
      <div class="terms">${terms}</div>
      <div class="defs">${defs}</div>
      <div class="match-msg${m.msgOk ? '' : ' bad'}" role="status">${esc(m.msg)}</div>
    </div>`;
  }

  function resultsView(s) {
    const g = game(), r = result(), ratio = r.total ? r.score / r.total : 0;
    const list = games(s), gi = list.findIndex(x => x.key === g.key), nextG = list[(gi + 1) % list.length];
    return `<div class="results">
      <span class="stamp">Game cleared</span>
      <div class="result-stars" aria-label="${starsFor(ratio)} of 3 stars">${starsHtml(starsFor(ratio))}</div>
      <div class="big-score">${r.score}<span>/${r.total}</span></div>
      <div class="result-label">${esc(r.label)}</div>
      <p class="result-msg">${g.outro ? esc(g.outro) : verdict(ratio)}</p>
      <div class="result-actions">
        <button type="button" class="btn ghost" data-act="replay">Play again</button>
        ${nextG && nextG.key !== g.key ? `<button type="button" class="btn" data-act="game" data-arg="${esc(nextG.key)}">Next: ${esc(nextG.name)}</button>` : ''}
      </div>
    </div>`;
  }

  function playView(s) {
    const g = game(), st = state.gs;
    if (!g.type || !st) return '';
    if (st.done) return resultsView(s);
    const hue = HUES[Math.max(0, games(s).indexOf(g)) % HUES.length];
    const intro = `<div class="game-intro"><div class="mono-label">${esc(g.tag || '')}</div><h3 class="game-title">${esc(g.name)}</h3>${g.how ? `<p class="how">${esc(g.how)}</p>` : ''}</div>`;
    const body = g.type === 'quiz' ? quizView(g, st, hue) : g.type === 'pick' ? pickView(g, st, hue) : g.type === 'order' ? orderView(g, st, hue) : matchView(g, st);
    return intro + body;
  }

  function notebookView(s) {
    const recap = (s.recap || []).map((text, i) => `<li><span class="cheat-n">${i + 1}</span><span>${esc(text)}</span></li>`).join('');
    const paras = String(s.reflection || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');
    return `<section class="notebook" aria-label="Notes from the session">
      <div class="cheat">
        <div class="mono-label">Key takeaways</div>
        <h3>What the session covered</h3>
        <ol>${recap}</ol>
      </div>
      <article class="reflection">
        <div class="mono-label">My reflection</div>
        <h3>What I'm taking away</h3>
        ${paras || '<p class="empty">Not written yet.</p>'}
        <div class="signoff">— Leonie</div>
      </article>
    </section>`;
  }

  function liveView(s) {
    return `<div class="session">
      <div>
        <div class="mono-label">${[`Session ${s.id}`, s.date, `with ${s.speaker}`].filter(Boolean).map(esc).join(' · ')}</div>
        <h2 class="session-title">${esc(s.title)}</h2>
        ${s.role ? `<p class="speaker-role">${esc(s.role)}</p>` : ''}
        ${s.note ? `<p class="session-note">${esc(s.note)}</p>` : ''}
      </div>
      ${notebookView(s)}
      <section class="practice" id="practice" aria-label="Practice games">
        <div class="practice-head">
          <div><div class="mono-label">Practice</div><h3 class="practice-title">Test yourself on this session</h3></div>
        </div>
        <div class="game-cards">${gameCardsView(s)}</div>
        <div class="panel">${playView(s)}</div>
      </section>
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
      <p class="soon-text">The notes and games for this session unlock after the talk. Meanwhile, keep your streak going on a live session.</p>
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
    // Light entrance motion only when a session or a game is newly opened, not on every click.
    if (s.id !== lastShown.session) $main.firstElementChild?.classList.add('enter');
    else if (state.game !== lastShown.game) $main.querySelector('.panel')?.classList.add('enter-panel');
    lastShown.session = s.id; lastShown.game = state.game;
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
      case 'game': openGame(arg, true); break;
      case 'replay': openGame(state.game); break;
      case 'answer': answer(Number(arg)); break;
      case 'next': nextItem(); break;
      case 'step': placeStep(Number(arg)); break;
      case 'term': pickTerm(Number(arg)); break;
      case 'def': pickDef(Number(arg)); break;
      case 'latest': openSession(latestId()); break;
      case 'reset': resetAll(); break;
    }
  });

  try { state.progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const fromHash = Number((location.hash || '').replace(/\D/g, ''));
  openSession(sessions.some(s => s.id === fromHash && s.status === 'live') ? fromHash : latestId());
})();
