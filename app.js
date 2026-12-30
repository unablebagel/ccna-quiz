"use strict";
const app = document.getElementById("app");
const KEY = "ccna-quiz:";
const COURSE_NAMES = { ITN: "CCNA 1: ITN", SRWE: "CCNA 2: SRWE", ENSA: "CCNA 3: ENSA" };

const load = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(KEY + k)) ?? fallback; } catch { return fallback; }
};
const save = (k, v) => {
  try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { /* storage blocked: still playable */ }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ---------- Data ----------
const questions = {}; // id -> question
const quizzes = {};   // id -> quiz
for (const c of COURSES) for (const z of c.quizzes) {
  z.id = `${c.course}/${z.title}`;
  z.qids = z.questions.map((q, i) => {
    const id = `${z.id}#${q.n ?? i + 1}`;
    questions[id] = { ...q, source: z.title };
    return id;
  });
  quizzes[z.id] = z;
}
// Picks are option indexes, or for a matching question the chosen category for each row ("" if unset).
const isRight = (q, picked) => q.match ? q.match.every(([, category], i) => picked[i] === category) : picked.length === q.a.length && q.a.every(i => picked.includes(i));
const isAnswered = picked => picked.length > 0 && !picked.includes("");
// Shuffling these would break their meaning or look odd.
const FIXED = /^(true|false|both|neither|none|all)\b/i;

// ---------- State ----------
let prefs = { course: "SRWE", mode: "practice", shuffle: true, ...load("prefs", {}) };
let scores = load("scores", {});   // quiz id -> best percent
let missed = load("missed", {});   // question id -> 1
let runs = load("runs", {});       // run key -> quiz in progress
// Migrate legacy single-run storage if present.
const legacyRun = load("run", null);
if (legacyRun && !legacyRun.finished && legacyRun.ids?.every(id => questions[id])) {
  const k = legacyRun.quizId ?? `custom:${legacyRun.name}`;
  if (!runs[k]) runs[k] = { ...legacyRun, key: k, updated: Date.now() };
  save("run", null);
}
for (const [k, r] of Object.entries(runs)) {
  if (!r || r.finished || !r.ids?.every(id => questions[id])) delete runs[k];
}
save("runs", runs);
let run = null;                    // currently open quiz
let openModules = new Set();

const saveRuns = () => save("runs", runs);
const saveRun = () => {
  if (!run) return;
  run.updated = Date.now();
  if (run.finished) delete runs[run.key];
  else runs[run.key] = run;
  saveRuns();
};
const runAnswered = r => (r.mode === "exam" ? r.picks.filter(isAnswered) : r.checked.filter(Boolean)).length;

function start(name, ids, quizId = null, key = quizId ?? `custom:${name}`) {
  run = {
    key, name, quizId, mode: prefs.mode, pos: 0, finished: false, updated: Date.now(),
    ids: prefs.shuffle ? shuffle(ids) : [...ids],
    picks: ids.map(() => []), checked: ids.map(() => false),
  };
  run.orders = run.ids.map(id => {
    const o = questions[id].o ?? questions[id].match.map(([text]) => text);
    const order = o.map((_, i) => i);
    return prefs.shuffle && !o.some(t => FIXED.test(t)) ? shuffle(order) : order;
  });
  saveRun();
  renderQuestion();
}

function record(i) {
  const id = run.ids[i];
  if (isRight(questions[id], run.picks[i])) delete missed[id]; else missed[id] = 1;
  save("missed", missed);
}

function finish() {
  if (run.mode === "exam") run.ids.forEach((_, i) => record(i));
  run.finished = true;
  if (run.quizId) {
    scores[run.quizId] = Math.max(scores[run.quizId] ?? 0, percent());
    save("scores", scores);
  }
  saveRun();
  renderResults();
}
const rightCount = () => run.ids.filter((id, i) => isRight(questions[id], run.picks[i])).length;
const percent = () => Math.round(100 * rightCount() / run.ids.length);

// ---------- Views ----------
function show(html, focus) {
  app.innerHTML = html;
  scrollTo(0, 0);
  app.querySelector(focus)?.focus({ preventScroll: true });
}

function renderHome() {
  const course = COURSES.find(c => c.course === prefs.course) ?? COURSES[0];
  const missedIds = course.quizzes.flatMap(z => z.qids).filter(id => missed[id]);
  const toggle = (act, value, label, on) =>
    `<button data-act="${act}" data-v="${value}" aria-pressed="${on}">${label}</button>`;
  const modules = Map.groupBy ? Map.groupBy(course.quizzes, z => z.module)
    : course.quizzes.reduce((m, z) => m.set(z.module, [...(m.get(z.module) ?? []), z]), new Map());

  const activeRuns = Object.values(runs).sort((a, b) => (b.updated ?? 0) - (a.updated ?? 0));

  show(`
    <h1 tabindex="-1">CCNA Quiz Practice</h1>
    ${activeRuns.length ? `<section class="card" aria-label="Quizzes in progress">
      <h2 style="margin-bottom:.6rem">In progress (${activeRuns.length})</h2>
      <div class="progress-list">${activeRuns.map(r => `<div class="progress-item">
        <div><strong>${esc(r.name)}</strong><br>
          <span class="muted">Question ${r.pos + 1} of ${r.ids.length} · ${runAnswered(r)} answered · ${r.mode}</span></div>
        <div class="row">
          <button class="primary" data-act="resume" data-v="${esc(r.key)}">Resume</button>
          <button data-act="discard" data-v="${esc(r.key)}" aria-label="Discard ${esc(r.name)}">Discard</button>
        </div>
      </div>`).join("")}</div></section>` : ""}
    <div class="row" role="group" aria-label="Course">
      ${COURSES.map(c => toggle("course", c.course, COURSE_NAMES[c.course], c === course)).join("")}
    </div>
    <section class="card" style="margin-top:1rem">
      <div class="row" role="group" aria-label="Mode">
        ${toggle("mode", "practice", "Practice", prefs.mode === "practice")}
        ${toggle("mode", "exam", "Exam", prefs.mode === "exam")}
        <label class="row" style="gap:.4rem"><input type="checkbox" id="shuffle" ${prefs.shuffle ? "checked" : ""}> Shuffle</label>
      </div>
      <p class="muted">${prefs.mode === "practice" ? "See the answer after each question." : "See your answers only after you finish."}</p>
      <div class="row">
        <button data-act="mixed" data-v="20">20 random questions</button>
        <button data-act="mixed" data-v="50">50 random questions</button>
        <button data-act="missed" ${missedIds.length ? "" : "disabled"}>Missed questions (${missedIds.length})</button>
      </div>
    </section>
    ${[...modules].map(([name, list]) => {
      const total = list.reduce((n, z) => n + z.qids.length, 0);
      const done = list.filter(z => z.id in scores).length;
      return `<details data-module="${esc(name)}" ${openModules.has(name) ? "open" : ""}>
        <summary>${esc(name)}<span class="muted">${done}/${list.length} done</span></summary>
        ${list.map(z => {
          const active = runs[z.id];
          const meta = active
            ? `In progress (${runAnswered(active)}/${active.ids.length})`
            : z.id in scores ? `Best ${scores[z.id]}%` : `${z.qids.length} question${z.qids.length > 1 ? "s" : ""}`;
          return `<button class="quiz" data-act="quiz" data-v="${esc(z.id)}"><span>${esc(z.title)}</span>
          <span class="muted${active ? " active-tag" : ""}">${meta}</span></button>`;
        }).join("")}
        ${list.length > 1 ? (() => {
          const mKey = `module:${course.course}/${name}`;
          const active = runs[mKey];
          const meta = active ? `In progress (${runAnswered(active)}/${active.ids.length})` : `${total} questions`;
          return `<button class="quiz" data-act="module" data-v="${esc(name)}"><span>Whole module</span><span class="muted${active ? " active-tag" : ""}">${meta}</span></button>`;
        })() : ""}
      </details>`;
    }).join("")}
    <p class="muted">Scores are saved in this browser only.</p>`, "h1");
}

const matchHtml = (i, reveal) => {
  const { match, extra = [] } = questions[run.ids[i]]; // extra: choices that match nothing
  const categories = [...new Set([...match.map(([, category]) => category), ...extra])].sort();
  return run.orders[i].map(row => {
    const [text, answer] = match[row], picked = run.picks[i][row] ?? "";
    if (!reveal) return `<label class="match"><span>${esc(text)}</span><select data-row="${row}"><option value="">Choose…</option>
      ${categories.map(c => `<option ${c === picked ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>`;
    const right = picked === answer;
    return `<div class="match ${right ? "right" : "wrong"}"><span>${esc(text)}</span><div><b>${right ? "Correct" : "Correct answer"}: ${esc(answer)}</b>
      ${right ? "" : `<br>You chose: ${esc(picked || "nothing")}`}</div></div>`;
  }).join("");
};
const imageHtml = q => q.img ? `<a class="exhibit" href="${esc(q.img)}" target="_blank" title="Open full size"><img src="${esc(q.img)}" alt="${esc(q.alt)}"></a>` : "";
const fileHtml = q => q.file ? `<p><a class="file" href="${esc(q.file)}" download>Download PT Activity</a>
  <span class="muted">Opens in Cisco Packet Tracer</span></p>` : "";
const optionsHtml = (i, reveal) => {
  const q = questions[run.ids[i]];
  if (q.match) return matchHtml(i, reveal);
  const multi = q.a.length > 1;
  return run.orders[i].map(o => {
    const picked = run.picks[i].includes(o), right = q.a.includes(o);
    const state = !reveal ? "" : right ? "done right" : picked ? "done wrong" : "done";
    const tag = !reveal ? "" : right ? (picked ? "Correct" : "Correct answer") : picked ? "Your answer" : "";
    return `<label class="option ${state}"><input type="${multi ? "checkbox" : "radio"}" name="q${i}" value="${o}"
      ${picked ? "checked" : ""} ${reveal ? "disabled" : ""}><span>${esc(q.o[o])}</span>${tag ? `<b>${tag}</b>` : ""}</label>`;
  }).join("");
};
const notesHtml = q => `${q.why ? `<p>${esc(q.why)}</p>` : ""}
  ${q.note ? `<p class="warn">${esc(q.note)}</p>` : ""}
  ${q.check ? `<p class="warn">Your spreadsheet marks this answer "Please double-check".</p>` : ""}`;

function renderQuestion() {
  const i = run.pos, q = questions[run.ids[i]], n = run.ids.length;
  const exam = run.mode === "exam", reveal = run.checked[i], last = i === n - 1;
  const alreadyAsked = /choose|all that apply/i.test(q.q);
  const right = isRight(q, run.picks[i]);
  show(`
    <div class="row between"><button class="link" data-act="home">Back to quizzes</button>
      <span class="muted">Question ${i + 1} of ${n}</span></div>
    <progress max="${n}" value="${exam ? run.picks.filter(isAnswered).length : run.checked.filter(Boolean).length}" aria-label="Progress"></progress>
    <section class="card">
      <p class="muted" style="margin:0 0 .5rem">${esc(q.source)}</p>
      ${imageHtml(q)}${fileHtml(q)}
      <h1 class="question" tabindex="-1">${esc(q.q)}</h1>
      ${q.a?.length > 1 && !alreadyAsked ? `<p class="muted">Choose ${q.a.length}.</p>` : ""}
      <div role="group" aria-label="Options">${optionsHtml(i, reveal)}</div>
      ${reveal ? `<div class="verdict" role="status"><strong class="${right ? "good" : "bad"}">${right ? "Correct" : "Not quite"}</strong>${notesHtml(q)}</div>` : ""}
      <div class="row between" style="margin-top:1rem">
        <button data-act="prev" ${i ? "" : "disabled"}>Previous</button>
        ${exam
          ? `<button class="primary" data-act="${last ? "finish" : "next"}">${last ? "Finish" : "Next"}</button>`
          : reveal
            ? `<button class="primary" data-act="${last ? "finish" : "next"}">${last ? "See results" : "Next"}</button>`
            : `<button class="primary" data-act="check" ${isAnswered(run.picks[i]) ? "" : "disabled"}>Check answer</button>`}
      </div>
    </section>
    ${exam ? `<nav class="dots" aria-label="Go to question">${run.ids.map((_, k) =>
      `<button data-act="goto" data-v="${k}" class="${isAnswered(run.picks[k]) ? "answered" : ""}" ${k === i ? 'aria-current="true"' : ""}
        aria-label="Question ${k + 1}${isAnswered(run.picks[k]) ? ", answered" : ""}">${k + 1}</button>`).join("")}</nav>` : ""}
    <p class="muted">Keyboard: number keys pick an option, Enter continues.</p>`,
    reveal ? ".primary" : ".question");
}

function renderResults() {
  const wrong = run.ids.map((_, i) => i).filter(i => !isRight(questions[run.ids[i]], run.picks[i]));
  show(`
    <h1 tabindex="-1">${esc(run.name)}</h1>
    <section class="card">
      <div class="score">${percent()}%</div>
      <p>${rightCount()} of ${run.ids.length} correct</p>
      <div class="row">
        ${wrong.length ? `<button class="primary" data-act="retry-wrong">Retry the ${wrong.length} you missed</button>` : ""}
        <button data-act="again">Start again</button>
        <button data-act="home">Back to quizzes</button>
      </div>
    </section>
    ${wrong.map(i => {
      const q = questions[run.ids[i]];
      return `<section class="card"><p class="muted" style="margin:0 0 .5rem">${esc(q.source)}</p>
        ${imageHtml(q)}${fileHtml(q)}<h2 class="question">${esc(q.q)}</h2>${isAnswered(run.picks[i]) ? "" : `<p class="bad">${run.picks[i].some(p => p !== "") ? "Not fully answered" : "Not answered"}</p>`}
        ${optionsHtml(i, true)}<div class="verdict">${notesHtml(q)}</div></section>`;
    }).join("")}`, "h1");
}

// ---------- Events ----------
const setPref = (k, v) => { prefs[k] = v; save("prefs", prefs); };
const move = pos => { run.pos = pos; saveRun(); renderQuestion(); };
const courseQuizzes = () => COURSES.find(c => c.course === prefs.course).quizzes;
const courseIds = () => courseQuizzes().flatMap(z => z.qids);

const actions = {
  home: renderHome,
  resume: v => { if (runs[v]) { run = runs[v]; renderQuestion(); } else renderHome(); },
  discard: v => {
    if (!runs[v] || !confirm(`Discard progress for "${runs[v].name}"?`)) return;
    delete runs[v];
    if (run?.key === v) run = null;
    saveRuns();
    renderHome();
  },
  course: v => { setPref("course", v); openModules.clear(); renderHome(); },
  mode: v => { setPref("mode", v); renderHome(); },
  quiz: v => begin(v, quizzes[v].title, quizzes[v].qids, v),
  module: v => begin(`module:${prefs.course}/${v}`, v, courseQuizzes().filter(z => z.module === v).flatMap(z => z.qids)),
  mixed: v => begin(`mixed:${prefs.course}/${v}`, `${prefs.course}: ${v} random questions`, shuffle(courseIds()).slice(0, +v)),
  missed: () => begin(`missed:${prefs.course}`, `${prefs.course}: missed questions`, courseIds().filter(id => missed[id])),
  prev: () => move(run.pos - 1),
  next: () => move(run.pos + 1),
  goto: v => move(+v),
  check: () => { run.checked[run.pos] = true; record(run.pos); saveRun(); renderQuestion(); },
  finish: () => {
    const blank = run.picks.filter(p => !isAnswered(p)).length;
    if (!blank || confirm(`${blank} question${blank > 1 ? "s are" : " is"} not answered. Finish anyway?`)) finish();
  },
  again: () => start(run.name, run.ids, run.quizId, run.key),
  "retry-wrong": () => start(run.name.replace(/( \(retry\))?$/, " (retry)"),
    run.ids.filter((id, i) => !isRight(questions[id], run.picks[i])), null, `retry:${run.key}`),
};
function begin(key, name, ids, quizId = null) {
  if (runs[key]) { run = runs[key]; return renderQuestion(); }
  start(name, ids, quizId, key);
}

app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (b) actions[b.dataset.act](b.dataset.v);
});
app.addEventListener("toggle", e => {
  const m = e.target.dataset?.module;
  if (m) e.target.open ? openModules.add(m) : openModules.delete(m);
}, true);
app.addEventListener("change", e => {
  if (e.target.id === "shuffle") return setPref("shuffle", e.target.checked);
  if (!e.target.closest(".option, .match")) return;
  // Update in place rather than re-rendering, so keyboard focus stays on the option.
  const selects = [...app.querySelectorAll(".match select")];
  const picks = run.picks[run.pos] = selects.length
    ? selects.reduce((p, x) => { p[x.dataset.row] = x.value; return p; }, selects.map(() => ""))
    : [...app.querySelectorAll(".option input:checked")].map(x => +x.value);
  const check = app.querySelector("[data-act=check]");
  if (check) check.disabled = !isAnswered(picks);
  if (run.mode === "exam") {
    app.querySelector("[aria-current]").classList.toggle("answered", isAnswered(picks));
    app.querySelector("progress").value = run.picks.filter(isAnswered).length;
  }
  saveRun();
});
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || !app.querySelector("progress")) return;
  if (/^[1-9]$/.test(e.key)) app.querySelectorAll(".option input:enabled")[e.key - 1]?.click();
  else if (e.key === "Enter" && !e.target.closest("a, button, select")) {
    e.preventDefault(); // or the same keypress also activates the button that gets focus next
    app.querySelector(".primary")?.click();
  }
});

renderHome();
