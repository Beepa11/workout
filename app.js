// WORKOUT LOGGER
// Sections: 1 helpers, 2 saved data, 3 workouts, 4 rest timer, 5 screen awake,
//           6 workout screen, 7 history, 8 settings and backup, 9 pop-ups, 10 taps

// ---------------------------------------------------------------- 1 HELPERS

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const WEEK = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
const WEIGHT_STEPS = [1, 2.5, 5, 10]; // choices for how many pounds the + button adds
const BACKUP_EVERY_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

let undoAction = null; // what the Undo button does right now
const $ = (selector) => document.querySelector(selector);
const copy = (thing) => JSON.parse(JSON.stringify(thing));

// Makes text safe to put inside HTML.
function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

// Dates are stored like "2026-12-28", in the phone's own time zone.
function dateKey(d = new Date()) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
const toDate = (key) => new Date(key + "T12:00:00");
const weekdayOf = (key) => DAY_KEYS[toDate(key).getDay()];
function niceDate(key) {
  const options = { weekday: "short", month: "short", day: "numeric" };
  if (key.slice(0, 4) !== dateKey().slice(0, 4)) options.year = "numeric";
  return toDate(key).toLocaleDateString("en-US", options);
}
const clock = (seconds) => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");

// Reads a typed number. Returns null when the box is empty or not a number.
function toNumber(value, max) {
  if (value === null || value === undefined || String(value).trim() === "") return null;
  const n = Number(String(value).replace(",", "."));
  return Number.isFinite(n) ? Math.min(max, Math.max(0, Math.round(n * 100) / 100)) : null;
}

// ------------------------------------------------------------- 2 SAVED DATA
// Everything lives in this phone's browser storage under one name.

const SAVE_NAME = "workout-logger";
const emptyData = () => ({ version: 1, workouts: {}, plan: {}, custom: [], notes: {}, steps: {}, theme: "light", rest: 90, lastExport: null, remindAfter: null });
let lastSaved = null; // the exact text we last read or wrote, to notice changes from another open copy
let data = loadData();

function loadData() {
  const saved = localStorage.getItem(SAVE_NAME);
  lastSaved = saved;
  if (!saved) return emptyData();
  try {
    return cleanData(JSON.parse(saved));
  } catch (error) {
    // Never throw away data we could not read. Keep it under another name.
    localStorage.setItem(SAVE_NAME + "-unreadable", saved);
    return emptyData();
  }
}

function save() {
  try {
    const text = JSON.stringify(data);
    localStorage.setItem(SAVE_NAME, text);
    lastSaved = text;
    return true;
  } catch (error) {
    toast("Couldn't save. Phone storage may be full. Export a backup in Settings.");
    return false;
  }
}

// Checks data from storage or a backup file and keeps only what makes sense.
function cleanData(raw) {
  if (!raw || typeof raw !== "object" || !raw.workouts || typeof raw.workouts !== "object") {
    throw new Error("Not a workout backup");
  }
  const clean = emptyData();
  const list = (x) => (Array.isArray(x) ? x : []);
  const time = (x) => (Number.isFinite(x) ? x : null);
  const cleanItem = (item) => ({
    name: String(item.name).slice(0, 80),
    lo: toNumber(item.lo, 999) ?? 8,
    hi: toNumber(item.hi, 999) ?? 12,
    rest: toNumber(item.rest, 900) ?? 90,
  });
  for (const w of Object.values(raw.workouts)) {
    if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(w.date) || isNaN(toDate(w.date)) || !WEEK.includes(w.day)) continue;
    clean.workouts[w.date + "_" + w.day] = {
      date: w.date,
      day: w.day,
      updated: time(w.updated) ?? 0,
      items: list(w.items).filter((i) => i && i.name).map((i) => ({
        ...cleanItem(i),
        bumped: Boolean(i.bumped),
        sets: list(i.sets).filter(Boolean).map((s) => ({
          w: toNumber(s.w, 9999), r: toNumber(s.r, 9999), rir: toNumber(s.rir, 3), done: Boolean(s.done),
        })),
      })),
    };
  }
  for (const day of WEEK) {
    if (raw.plan && Array.isArray(raw.plan[day])) {
      clean.plan[day] = raw.plan[day].filter((i) => i && i.name).map((i) => ({ ...cleanItem(i), sets: toNumber(i.sets, 20) || 1 }));
    }
  }
  clean.custom = list(raw.custom).filter((c) => c && c.name).map((c) => ({
    name: String(c.name).slice(0, 80),
    kind: ["weight", "body", "assist", "time", "cardio"].includes(c.kind) ? c.kind : "weight",
  }));
  // Notes and weight jumps are stored by exercise name.
  for (const [name, note] of Object.entries(raw.notes || {})) {
    if (typeof note === "string" && note.trim()) clean.notes[name.slice(0, 80)] = note.slice(0, 500);
  }
  for (const [name, step] of Object.entries(raw.steps || {})) {
    if (WEIGHT_STEPS.includes(step)) clean.steps[name.slice(0, 80)] = step;
  }
  clean.theme = raw.theme === "dark" ? "dark" : "light";
  clean.rest = toNumber(raw.rest, 900) ?? 90;
  clean.lastExport = time(raw.lastExport);
  clean.remindAfter = time(raw.remindAfter);
  return clean;
}

// --------------------------------------------------------------- 3 WORKOUTS

function allExercises() {
  return [...data.custom.map((c) => ({ ...c, group: "My exercises", gear: "Added by you", each: false })), ...LIBRARY];
}
function info(name) {
  return allExercises().find((e) => e.name === name) || { name, group: "Other", gear: "", kind: "weight", each: false };
}

function planFor(day) {
  return data.plan[day] || PLAN[day].list.map(([name, sets, lo, hi, rest]) => ({ name, sets, lo, hi, rest }));
}

// What we are looking at on the workout screen.
let view = pickStart();
let current = openWorkout(view.date, view.day);

// Between midnight and 4 AM you may still be finishing yesterday's workout.
function lateNightDate() {
  return new Date().getHours() < 4 ? dateKey(new Date(Date.now() - 5 * 60 * 60 * 1000)) : null;
}

// Today's workout, or the one you were already in the middle of.
function pickStart() {
  const today = dateKey();
  const recent = Object.values(data.workouts)
    .filter((w) => w.items.some((i) => i.sets.some((s) => s.done)))
    .filter((w) => w.date === today || (w.date === lateNightDate() && Date.now() - w.updated < 3 * 60 * 60 * 1000))
    .sort((a, b) => b.updated - a.updated)[0];
  return recent ? { date: recent.date, day: recent.day, open: {}, live: true } : { date: today, day: weekdayOf(today), open: {}, live: true };
}

function openWorkout(date, day) {
  const id = date + "_" + day;
  if (data.workouts[id]) return data.workouts[id];
  // Not started yet: build it from the plan. It is stored once you change something.
  return { date, day, updated: 0, items: planFor(day).map((p) => newItem(p, date, day)) };
}

// How many pounds one tap adds for this exercise.
const stepOf = (name) => data.steps[name] || (SMALL_STEP_EXERCISES.includes(name) ? 2.5 : 5);

// If the app is also open in a Chrome tab, start from whatever that copy saved,
// so an old copy can never wipe newer workouts.
function catchUp() {
  if (localStorage.getItem(SAVE_NAME) !== lastSaved) data = loadData();
}

function saveWorkout() {
  // Undo would also wipe this newer change, so stop offering it.
  if (undoAction) { undoAction = null; $("#toast").hidden = true; }
  catchUp();
  current.updated = Date.now();
  data.workouts[current.date + "_" + current.day] = current;
  if (save() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}

// Every past session of one exercise, oldest first. Only checked sets count.
function sessionsOf(name) {
  const found = [];
  for (const w of Object.values(data.workouts)) {
    const items = w.items.filter((i) => i.name === name);
    const sets = items.flatMap((i) => i.sets.filter((s) => s.done));
    if (sets.length) found.push({ date: w.date, day: w.day, updated: w.updated, sets, items });
  }
  return found.sort((a, b) => a.date.localeCompare(b.date) || a.updated - b.updated);
}

// The most recent session before the workout on the given date.
function lastSession(name, date, day) {
  return sessionsOf(name).filter((s) => s.date < date || (s.date === date && s.day !== day)).pop() || null;
}

function lastSet(last, index) {
  return last ? last.sets[Math.min(index, last.sets.length - 1)] : null;
}

// A fresh exercise, filled in with last session's numbers.
function newItem(p, date, day) {
  const last = lastSession(p.name, date, day);
  const sets = Array.from({ length: p.sets }, (_, i) => {
    const before = lastSet(last, i);
    return { w: before ? before.w : null, r: before ? before.r : p.lo, rir: null, done: false };
  });
  return { name: p.name, lo: p.lo, hi: p.hi, rest: p.rest, bumped: false, sets };
}

function defaultsFor(name) {
  const kind = info(name).kind;
  if (kind === "cardio") return { name, sets: 1, lo: 20, hi: 20, rest: data.rest };
  if (kind === "time") return { name, sets: 3, lo: 30, hi: 45, rest: data.rest };
  return { name, sets: 3, lo: 8, hi: 12, rest: data.rest };
}

// The "add weight" rule: every set reached the top reps with 1 or more left.
// Returns "up", "ask" (reps left were not filled in) or null.
function progress(item) {
  if (info(item.name).kind === "cardio" || !item.sets.length) return null;
  if (!item.sets.every((s) => s.done && s.r !== null && s.r >= item.hi)) return null;
  if (item.sets.some((s) => s.rir === 0)) return null;
  return item.sets.some((s) => s.rir === null) ? "ask" : "up";
}

function harderText(name, when) {
  const e = info(name);
  if (e.kind === "assist") return `Use ${stepOf(name)} lb less help ${when}.`;
  if (e.kind === "body") return HARDER_TIPS[name] || "Add a little weight, or pick a harder version.";
  if (e.kind === "time") return `Add weight or hold longer ${when}.`;
  return `Add ${stepOf(name)} lb ${when}.`;
}

const repWord = (e) => ({ time: "sec", cardio: "min" })[e.kind] || "reps";

// "135 lb × 5"
function setText(e, s) {
  const reps = s.r === null ? "–" : s.r;
  if (e.kind === "cardio") return reps + " min";
  const amount = e.kind === "time" ? reps + " sec" : reps;
  if (e.kind === "assist") return `${s.w ?? "–"} lb help × ${amount}`;
  if (!s.w) {
    if (e.kind === "weight") return `– lb × ${amount}`;
    return e.kind === "time" ? amount : plural(reps, "rep");
  }
  return `${e.kind === "weight" ? "" : "+"}${s.w} lb × ${amount}`;
}
const leftText = (s) => (s.rir === null ? "" : `, ${s.rir === 3 ? "3+" : s.rir} left`);

function targetText(item) {
  const e = info(item.name);
  const range = item.lo === item.hi ? item.lo : item.lo + "–" + item.hi;
  if (e.kind === "cardio") return `Aim for ${range} minutes`;
  return `${plural(item.sets.length, "set")} of ${range} ${repWord(e)}${e.each ? " each side" : ""}`;
}

function changedFromPlan() {
  const shape = (items) => JSON.stringify(items.map((i) => [i.name, Array.isArray(i.sets) ? i.sets.length : i.sets, i.lo, i.hi, i.rest]));
  return shape(current.items) !== shape(planFor(current.day));
}

// -------------------------------------------------------------- 4 REST TIMER
// We store the finish time, so the timer stays right even if the app reloads.

const TIMER_NAME = "workout-logger-timer";
let timer = null;
try { timer = JSON.parse(localStorage.getItem(TIMER_NAME)); } catch (error) { /* start with no timer */ }

function setTimer(value) {
  timer = value;
  try {
    if (timer) localStorage.setItem(TIMER_NAME, JSON.stringify(timer));
    else localStorage.removeItem(TIMER_NAME);
  } catch (error) { /* the timer still runs, it just won't survive a reload */ }
  drawTimer();
}

// "set" remembers which set started the timer, so unchecking it can stop the timer.
function startRest(seconds, set) {
  if (seconds > 0) setTimer({ end: Date.now() + seconds * 1000, total: seconds, rang: false, set });
}

function drawTimer() {
  const box = $("#timer");
  if (!timer) { box.hidden = true; return; }
  const left = Math.ceil((timer.end - Date.now()) / 1000);
  if (left <= -20) { setTimer(null); return; } // clear the "rest over" message

  if (left <= 0 && !timer.rang && document.visibilityState === "visible") {
    timer.rang = true;
    if (navigator.vibrate) navigator.vibrate([400, 150, 400, 150, 700]);
  }
  const mode = left > 0 ? "running" : "over";
  if (box.hidden || box.dataset.mode !== mode) {
    box.hidden = false;
    box.dataset.mode = mode;
    box.innerHTML = mode === "running"
      ? `<div class="drain"></div>
         <div class="time"><small>Rest</small><b></b></div>
         <button data-do="rest-less" aria-label="15 seconds less">−15</button>
         <button data-do="rest-more" aria-label="15 seconds more">+15</button>
         <button data-do="rest-stop">Skip</button>`
      : `<div class="time"><b>Rest over</b></div><button data-do="rest-stop">OK</button>`;
  }
  if (mode === "running") {
    box.querySelector("b").textContent = clock(left);
    box.querySelector(".drain").style.width = Math.round(Math.min(1, left / timer.total) * box.clientWidth) + "px";
  }
}
setInterval(drawTimer, 250);

// ------------------------------------------------------------ 5 SCREEN AWAKE
// Keeps the screen on while the workout screen is open. Lets it sleep again
// when the workout is finished or you haven't touched it for 30 minutes.

let awake = null;
let askingAwake = false;
let lastTouch = Date.now();

function workoutFinished() {
  const sets = current.items.flatMap((i) => i.sets);
  return sets.length > 0 && sets.every((s) => s.done);
}

async function updateAwake() {
  if (!navigator.wakeLock || askingAwake) return;
  const wanted = document.visibilityState === "visible" && page().name === "workout" && current.items.length > 0 &&
    (current.date === dateKey() || current.date === lateNightDate()) && !workoutFinished() && Date.now() - lastTouch < 30 * 60 * 1000;
  if (wanted && !awake) {
    askingAwake = true;
    try {
      awake = await navigator.wakeLock.request("screen");
      awake.addEventListener("release", () => { awake = null; });
    } catch (error) { awake = null; /* the phone said no, for example in battery saver */ }
    askingAwake = false;
  } else if (!wanted && awake) {
    awake.release();
    awake = null;
  }
}
setInterval(updateAwake, 15000);

// ---------------------------------------------------------- 6 WORKOUT SCREEN

function drawWorkout() {
  const today = dateKey();
  const isPast = current.date !== today;
  const sets = current.items.flatMap((i) => i.sets);
  const done = sets.filter((s) => s.done).length;

  const days = WEEK.map((day) => `
    <button class="day ${day === current.day ? "on" : ""}" data-do="day" data-day="${day}"
      aria-pressed="${day === current.day}" aria-label="${DAY_NAMES[day]}${day === weekdayOf(today) ? ", today" : ""}">
      ${DAY_NAMES[day].slice(0, 3)}${day === weekdayOf(today) ? "<i></i>" : ""}
    </button>`).join("");

  $("#screen").innerHTML = `
    ${isPast
      ? `<div class="note"><p>You're editing <b>${niceDate(current.date)}</b>. Every change saves to that day.</p>
         <div class="row"><button class="main" data-do="today">Back to today</button>
         ${isSaved() ? `<button data-do="change-date">Change date</button>` : ""}</div></div>`
      : `<div class="days">${days}</div>`}
    <header class="top">
      <div><h1>${DAY_NAMES[current.day]}</h1><p>${PLAN[current.day].title}</p></div>
      ${sets.length ? `<p class="count"><b>${done}</b> of ${sets.length}<br>sets done</p>` : ""}
    </header>
    ${isPast ? "" : installNote() + backupNote()}
    ${current.items.length ? current.items.map((_, i) => cardHtml(i)).join("")
      : `<div class="empty"><h2>Nothing planned</h2><p>Rest up, pick another day above, or add an exercise.</p></div>`}
    ${workoutFinished() ? finishedHtml() : ""}
    <button class="wide" data-do="add">Add exercise</button>
    ${!isPast && current.items.length && changedFromPlan()
      ? `<div class="note"><p>You changed this workout. The changes are only for today unless you keep them.</p>
         <button data-do="keep-plan">Use this every ${DAY_NAMES[current.day]}</button></div>` : ""}
    ${isSaved() ? `<button class="wide danger" data-do="delete-workout">${isPast ? "Delete this workout" : "Start today over"}</button>` : ""}`;
  updateAwake();
}

// Has anything been changed in this workout yet?
const isSaved = () => Boolean(data.workouts[current.date + "_" + current.day]);

function finishedHtml() {
  const ups = current.items.filter((i) => progress(i) === "up");
  return `<div class="note good"><h2>Workout complete</h2>
    ${ups.length ? `<p>Ready to go up next time:</p><ul>${ups.map((i) => `<li><b>${esc(i.name)}</b>. ${harderText(i.name, "next time")}</li>`).join("")}</ul>`
      : "<p>Every set is saved. Aim for one more rep next time.</p>"}</div>`;
}

// The set that shows its buttons: the one you tapped, or the next one to do.
function openSet(item, i) {
  if (view.open[i] !== undefined) return view.open[i];
  return item.sets.findIndex((s) => !s.done);
}

function cardHtml(i) {
  const item = current.items[i];
  const e = info(item.name);
  const last = lastSession(item.name, current.date, current.day);
  const allDone = item.sets.length > 0 && item.sets.every((s) => s.done);

  let tip = "";
  const now = progress(item);
  if (now === "up") tip = `<div class="tip"><p><b>Time to go up.</b> ${harderText(item.name, "next time")}</p></div>`;
  else if (now === "ask") tip = `<div class="tip"><p>You hit the top reps on every set. Tap a set and fill in reps left to see if it's time to go up.</p></div>`;
  else if (last && !item.bumped && !weightChanged(item, last) && !item.sets.some((s) => s.done) && last.items.every((x) => progress(x) === "up")) {
    const canApply = (e.kind === "weight" || e.kind === "assist") && last.sets.some((s) => s.w !== null);
    tip = `<div class="tip"><p><b>Time to go up.</b> ${harderText(item.name, "today")}</p>
      ${canApply ? `<button data-do="bump" data-i="${i}">${e.kind === "assist" ? "−" : "+"}${stepOf(item.name)} lb</button>` : ""}</div>`;
  }

  return `<section class="card ${allDone ? "finished" : ""}" data-card="${i}">
    <div class="cardtop">
      <div><h2>${esc(item.name)}</h2><p>${targetText(item)}</p></div>
      <button class="icon" data-do="menu" data-i="${i}" aria-label="Options for ${esc(item.name)}">•••</button>
    </div>
    ${data.notes[item.name] ? `<button class="mynote" data-do="note" data-i="${i}" aria-label="Edit note">${esc(data.notes[item.name])}</button>` : ""}
    ${tip}
    ${item.sets.map((_, s) => setHtml(i, s, e, last)).join("")}
    <div class="setcount">
      <button data-do="del-set" data-i="${i}" ${item.sets.length < 2 ? "disabled" : ""}>Remove set</button>
      <button data-do="add-set" data-i="${i}">Add set</button>
      ${data.notes[item.name] ? "" : `<button data-do="note" data-i="${i}">Add note</button>`}
    </div>
  </section>`;
}

function setHtml(i, s, e, last) {
  const item = current.items[i];
  const set = item.sets[s];
  const before = lastSet(last, s);
  const lastText = before ? `Last: ${setText(e, before)}${leftText(before)}` : "First time";
  const at = `data-i="${i}" data-s="${s}"`;
  const label = e.kind === "cardio" ? "Time" : "Set " + (s + 1);

  if (openSet(item, i) !== s) {
    const missing = set.done && set.rir === null && e.kind !== "cardio";
    return `<div class="set ${set.done ? "done" : ""}">
      <button class="summary" data-do="open" ${at} aria-label="Edit ${label}">
        <span class="n">${label}</span>
        <span><b data-sum="${s}">${setText(e, set)}${set.done ? leftText(set) : ""}</b>
        <small>${missing ? "<em>Add reps left</em> · " : ""}${lastText}</small></span>
      </button>
      <button class="check" data-do="done" ${at} role="checkbox" aria-checked="${set.done}" aria-label="${label} done">${set.done ? "✓" : ""}</button>
    </div>`;
  }

  const stepper = (field, name, value, mode) => `
    <div class="stepper"><label for="${field}${i}-${s}">${name}</label>
      <button data-do="step" data-f="${field}" data-by="-1" ${at} aria-label="Less ${name}">−</button>
      <input id="${field}${i}-${s}" data-f="${field}" ${at} inputmode="${mode}" autocomplete="off" placeholder="–" value="${value ?? ""}">
      <button data-do="step" data-f="${field}" data-by="1" ${at} aria-label="More ${name}">+</button>
    </div>`;
  const weightName = { assist: "lb of help", body: "lb added", time: "lb added" }[e.kind] || "lb";

  return `<div class="set open ${set.done ? "done" : ""}">
    <button class="openhead" data-do="close" ${at}><b>${label}</b><span>${lastText}</span></button>
    <div class="steppers ${e.kind === "cardio" ? "one" : ""}">
      ${e.kind === "cardio" ? "" : stepper("w", weightName, set.w, "decimal")}
      ${stepper("r", { time: "seconds", cardio: "minutes" }[e.kind] || "reps", set.r, "numeric")}
    </div>
    <div class="finish">
      ${e.kind === "cardio" ? "" : `<div class="rir" role="group" aria-label="Reps left in the tank"><span>${e.kind === "time" ? "Effort left (0 = none)" : "Reps left in the tank"}</span>
        ${[0, 1, 2, 3].map((n) => `<button data-do="rir" data-n="${n}" ${at} aria-pressed="${set.rir === n}">${n === 3 ? "3+" : n}</button>`).join("")}</div>`}
      <button class="donebtn" data-do="done" ${at} role="checkbox" aria-checked="${set.done}"><i>${set.done ? "✓" : ""}</i>Done</button>
    </div>
  </div>`;
}

// Did you already pick a different weight from last time?
function weightChanged(item, last) {
  return item.sets.some((s, n) => (s.w ?? 0) !== (lastSet(last, n).w ?? 0));
}

function redrawCard(i) {
  const card = document.querySelector(`[data-card="${i}"]`);
  if (card) card.outerHTML = cardHtml(i);
}

// Change one number. Later sets that had the same weight follow along.
function changeNumber(i, s, field, value) {
  const item = current.items[i];
  const old = item.sets[s][field];
  item.sets[s][field] = value;
  if (field === "w" && !item.sets[s].done) {
    item.sets.forEach((set, n) => { if (n > s && !set.done && set.w === old) set.w = value; });
  }
  saveWorkout();
  // Update the text in place, so the keyboard and your taps are not interrupted.
  const card = document.querySelector(`[data-card="${i}"]`);
  const e = info(item.name);
  item.sets.forEach((set, n) => {
    const text = card.querySelector(`[data-sum="${n}"]`);
    if (text) text.textContent = setText(e, set) + (set.done ? leftText(set) : "");
  });
  const box = card.querySelector(`input[data-f="${field}"][data-s="${s}"]`);
  if (box && box !== document.activeElement) box.value = value ?? "";
  // You changed the weight yourself, so take away the "+5 lb" button.
  const bump = card.querySelector('[data-do="bump"]');
  if (bump && field === "w") bump.closest(".tip").remove();
}

function stepNumber(button) {
  const { i, s, f, by } = button.dataset;
  const e = info(current.items[i].name);
  const now = current.items[i].sets[s][f];
  const step = f === "w" ? stepOf(e.name) : e.kind === "time" || e.kind === "cardio" ? 5 : 1;
  // An empty barbell weighs 45, so start there.
  const next = f === "w" && now === null && by > 0 && e.gear === "Barbell" ? 45 : (now ?? 0) + step * by;
  document.activeElement.blur();
  changeNumber(+i, +s, f, toNumber(next, f === "w" ? 2000 : 999));
}

function toggleDone(i, s) {
  const item = current.items[i];
  const set = item.sets[s];
  // No rest timer when you are only fixing an old workout.
  const live = current.date === dateKey() || current.date === lateNightDate();
  set.done = !set.done;
  delete view.open[i];
  saveWorkout();
  if (set.done) {
    if (workoutFinished()) setTimer(null);
    else if (live && info(item.name).kind !== "cardio") startRest(item.rest, i + "-" + s);
    if (info(item.name).kind === "weight" && set.w === null) toast("Saved without a weight. Tap the set to add one.");
  } else if (timer && timer.set === i + "-" + s) {
    setTimer(null); // checked by accident
  }
  drawWorkout();
}

function showWorkout(date, day) {
  view = { date, day, open: {}, live: date === dateKey() }; // live: a workout happening now, not an old one
  current = openWorkout(date, day);
}

// Remembers the workout, makes a change, and offers Undo.
function changeWithUndo(message, change) {
  const before = copy(current);
  change();
  view.open = {};
  saveWorkout();
  drawWorkout();
  toast(message, () => {
    current = before;
    view = { ...view, date: before.date, day: before.day, open: {} };
    saveWorkout();
    draw();
  });
}

function swapExercise(i, name) {
  const old = current.items[i];
  const doneSets = old.sets.filter((s) => s.done);
  const slot = info(name).kind === info(old.name).kind ? { ...old, name } : { ...defaultsFor(name), rest: old.rest };
  slot.sets = old.sets.length - doneSets.length || old.sets.length;
  const fresh = newItem(slot, current.date, current.day);
  changeWithUndo(`Swapped to ${name}`, () => {
    // Sets you already did stay in your history under the old exercise.
    if (doneSets.length) current.items.splice(i, 1, { ...old, sets: doneSets }, fresh);
    else current.items.splice(i, 1, fresh);
  });
}

// ---------------------------------------------------------------- 7 HISTORY

let historyTab = "exercises";

function drawHistoryList() {
  const tabs = [["exercises", "Exercises"], ["workouts", "Workouts"]].map(([id, label]) =>
    `<button data-do="history-tab" data-id="${id}" aria-pressed="${historyTab === id}">${label}</button>`).join("");
  $("#screen").innerHTML = `<header class="top"><h1>History</h1></header>
    <div class="choice">${tabs}</div>
    ${historyTab === "workouts" ? workoutListHtml() : exerciseListHtml()}`;
}

function exerciseListHtml() {
  const names = [...new Set(Object.values(data.workouts).flatMap((w) => w.items.map((i) => i.name)))];
  const rows = names.map((name) => ({ name, sessions: sessionsOf(name) })).filter((x) => x.sessions.length)
    .sort((a, b) => b.sessions.at(-1).date.localeCompare(a.sessions.at(-1).date) || a.name.localeCompare(b.name));
  if (!rows.length) {
    return `<div class="empty"><h2>No history yet</h2><p>Check off a set and the exercise shows up here with its graph.</p><a class="button" href="#workout">Go to workout</a></div>`;
  }
  return `<div class="list">${rows.map(({ name, sessions }) => {
    const last = sessions.at(-1);
    const e = info(name);
    return `<a href="#history/${encodeURIComponent(name)}"><b>${esc(name)}</b>
      <small>${niceDate(last.date)} · ${setText(e, bestSet(e, last.sets))} · ${plural(sessions.length, "session")}</small></a>`;
  }).join("")}</div>`;
}

function workoutListHtml() {
  const all = Object.values(data.workouts).sort((a, b) => b.date.localeCompare(a.date) || b.updated - a.updated);
  return `<p class="hint">Tap a workout to fix it, move it to another date, or delete it.</p>
    <button class="wide" data-do="add-past">Add a missed workout</button>
    <div class="list">${all.map((w) => {
      const sets = w.items.flatMap((i) => i.sets);
      return `<button data-do="open-past" data-date="${w.date}" data-day="${w.day}"><b>${niceDate(w.date)}</b>
        <small>${DAY_NAMES[w.day]} workout · ${sets.filter((x) => x.done).length} of ${plural(sets.length, "set")} done</small></button>`;
    }).join("")}</div>`;
}

// Heaviest set. Ties go to the one with more reps.
function bestSet(e, sets) {
  const sign = e.kind === "assist" ? -1 : 1;
  return [...sets].sort((a, b) => sign * ((b.w ?? 0) - (a.w ?? 0)) || (b.r ?? 0) - (a.r ?? 0))[0];
}

function metricsFor(e, sessions) {
  const best = (fn) => (sets) => {
    const values = sets.map(fn).filter((v) => v !== null);
    return values.length ? Math.max(...values) : null;
  };
  const weight = { id: "weight", label: "Top weight", unit: "lb", note: "Your heaviest set each session.", get: best((s) => s.w) };
  const reps = { id: "reps", label: { time: "Longest set", cardio: "Minutes" }[e.kind] || "Most reps", unit: repWord(e), note: "Your best set each session.", get: best((s) => s.r) };
  const strength = {
    id: "strength", label: "Strength", unit: "lb",
    note: "Estimated most you could lift once. It climbs when you add reps, even if the weight stays the same.",
    get: best((s) => (s.w && s.r ? Math.round(s.w * (s.r === 1 ? 1 : 1 + s.r / 30)) : null)),
  };
  if (e.kind === "weight") return [weight, strength];
  if (e.kind === "assist") {
    const least = (sets) => { const v = sets.map((s) => s.w).filter((x) => x !== null); return v.length ? Math.min(...v) : null; };
    return [{ ...weight, label: "Least help", note: "Lower is better: less help from the machine.", get: least }, reps];
  }
  return e.kind !== "cardio" && sessions.some((s) => s.sets.some((x) => x.w)) ? [reps, { ...weight, label: "Added weight" }] : [reps];
}

let metricId = null;

function drawExercise(name) {
  const e = info(name);
  const sessions = sessionsOf(name);
  const metrics = metricsFor(e, sessions);
  const metric = metrics.find((m) => m.id === metricId) || metrics[0];
  const points = sessions.map((s) => ({ date: s.date, value: metric.get(s.sets) })).filter((p) => p.value !== null);
  const last = sessions.at(-1);
  const goUp = last && last.items.every((i) => progress(i) === "up");

  $("#screen").innerHTML = `<a class="back" href="#history">‹ All exercises</a>
    <header class="top"><h1>${esc(name)}</h1></header>
    ${goUp ? `<div class="tip"><p><b>Time to go up.</b> ${harderText(name, "next time")}</p></div>` : ""}
    ${points.length ? `<section class="chartbox">
      ${metrics.length > 1 ? `<div class="choice">${metrics.map((m) => `<button data-do="metric" data-id="${m.id}" aria-pressed="${m === metric}">${m.label}</button>`).join("")}</div>` : `<h2>${metric.label}</h2>`}
      <p class="readout" aria-live="polite"></p>
      <div id="chart"></div>
      <p class="hint">${metric.note}</p>
    </section>` : ""}
    <h2 class="listhead">Sessions</h2>
    <div class="list">${sessions.length ? [...sessions].reverse().map((s) => `
      <button data-do="open-past" data-date="${s.date}" data-day="${s.day}" aria-label="Open ${niceDate(s.date)}"><b>${niceDate(s.date)}</b>
      ${s.sets.map((x) => `<span>${setText(e, x)}${leftText(x)}</span>`).join("")}</button>`).join("") : "<p>No sessions yet.</p>"}</div>`;
  if (points.length) drawChart(points, metric);
}

function drawChart(points, metric) {
  const box = $("#chart");
  const W = box.clientWidth, H = 106, left = 20, right = 20, top = 6, bottom = 15;
  const values = points.map((p) => p.value);
  // Pick round numbers for the scale on the left.
  const spread = Math.max(...values) - Math.min(...values) || Math.max(4, values[0] * 0.2);
  const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((s) => spread / s <= 4) || 2000;
  const min = Math.max(0, Math.floor((Math.min(...values) - step / 2) / step) * step);
  const max = Math.ceil((Math.max(...values) + step / 2) / step) * step;
  const t = points.map((p) => toDate(p.date).getTime());
  const x = (i) => Math.round(t.at(-1) === t[0] ? left + (points.length === 1 ? 0.5 : i / (points.length - 1)) * (W - left - right)
    : left + ((t[i] - t[0]) / (t.at(-1) - t[0])) * (W - left - right));
  const y = (v) => Math.round(top + (1 - (v - min) / (max - min)) * (H - top - bottom));
  const dot = (cx, cy, size, name) => `<rect class="${name}" x="${cx - (size - 1) / 2}" y="${cy - (size - 1) / 2}" width="${size}" height="${size}"/>`;
  const short = (key) => toDate(key).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  let grid = "";
  for (let v = min; v <= max; v += step) {
    grid += `<rect class="grid" x="${left}" y="${y(v)}" width="${W - left - right}" height="1"/><text x="${left - 3}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  }
  // Draw the line one pixel at a time, so it matches the rest of the art.
  let line = "";
  for (let i = 1; i < points.length; i++) {
    const [x1, y1, x2, y2] = [x(i - 1), y(values[i - 1]), x(i), y(values[i])];
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let n = 0; n <= steps; n++) line += dot(Math.round(x1 + ((x2 - x1) * n) / steps), Math.round(y1 + ((y2 - y1) * n) / steps), 1, "line");
  }
  const crowded = points.length > 25;
  box.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="${esc(metric.label)} over ${plural(points.length, "session")}. The list below has every number.">
    ${grid}
    <rect class="grid cursor" y="${top}" width="1" height="${H - top - bottom}"/>
    ${line}
    ${crowded ? "" : points.map((p, i) => dot(x(i), y(p.value), 3, "line")).join("")}
    <rect class="line pick" width="5" height="5"/>
    <text class="end" x="${x(points.length - 1) + 4}" y="${y(values.at(-1)) + 4}">${values.at(-1)}</text>
    <text x="${x(0)}" y="${H - 3}" text-anchor="${points.length > 1 ? "start" : "middle"}">${short(points[0].date)}</text>
    ${points.length > 1 && t[0] !== t.at(-1) ? `<text x="${x(points.length - 1)}" y="${H - 3}" text-anchor="end">${short(points.at(-1).date)}</text>` : ""}
  </svg>`;

  const pick = (i) => {
    $(".readout").innerHTML = `<b>${points[i].value} ${metric.unit}</b> ${niceDate(points[i].date)}`;
    box.querySelector(".pick").setAttribute("x", x(i) - 2);
    box.querySelector(".pick").setAttribute("y", y(points[i].value) - 2);
    box.querySelector(".cursor").setAttribute("x", x(i));
  };
  const nearest = (event) => {
    const at = event.clientX - box.getBoundingClientRect().left;
    pick(points.reduce((best, _, i) => (Math.abs(x(i) - at) < Math.abs(x(best) - at) ? i : best), 0));
  };
  box.onpointerdown = nearest;
  box.onpointermove = nearest;
  pick(points.length - 1);
}

// ---------------------------------------------------- 8 SETTINGS AND BACKUP

function workoutsDone() {
  return Object.values(data.workouts).filter((w) => w.items.some((i) => i.sets.some((s) => s.done)))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function backupNote() {
  const done = workoutsDone();
  if (!done.length || (data.remindAfter && Date.now() < data.remindAfter)) return "";
  const since = data.lastExport ?? toDate(done[0].date).getTime();
  const days = Math.floor((Date.now() - since) / DAY_MS);
  if (days < BACKUP_EVERY_DAYS) return "";
  return `<div class="note"><p><b>Time for a backup.</b> ${data.lastExport ? `Your last one was ${plural(days, "day")} ago.` : "You haven't made one yet."}</p>
    <div class="row"><button class="main" data-do="export">Export now</button><button data-do="snooze">Remind me tomorrow</button></div></div>`;
}

let installPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  if (!$("#sheet").open && !(document.activeElement && document.activeElement.tagName === "INPUT")) draw();
});
window.addEventListener("appinstalled", () => { installPrompt = null; draw(); });
function installNote() {
  return installPrompt ? `<div class="note"><p>Put this app on your home screen so it opens full screen and offline.</p><button class="main" data-do="install">Install app</button></div>` : "";
}

function drawSettings() {
  const done = workoutsDone();
  $("#screen").innerHTML = `<header class="top"><h1>Settings</h1></header>
    ${installNote()}
    <section class="card"><h2>Backup</h2>
      <p>Your workouts are stored only on this phone. ${plural(done.length, "workout")} saved. ${data.lastExport ? "Last backup: " + niceDate(dateKey(new Date(data.lastExport))) + "." : "No backup yet."}</p>
      <button class="main wide" data-do="export">Export backup</button>
      <button class="wide" data-do="import">Import backup</button>
      <input type="file" id="file" hidden>
      <p class="hint">The backup lands in your Downloads folder. Copy it to Google Drive or email it to yourself, so it survives a lost phone.</p>
    </section>
    <section class="card"><h2>Look</h2>
      <div class="choice">${["light", "dark"].map((t) => `<button data-do="theme" data-id="${t}" aria-pressed="${data.theme === t}">${t === "light" ? "Light" : "Dark"}</button>`).join("")}</div>
    </section>
    <section class="card"><h2>Rest time for added exercises</h2>
      <p>Each exercise has its own rest time. Change it from the ••• button on the exercise.</p>
      ${bigStepper("default-rest", clock(data.rest))}
    </section>
    <section class="card"><h2>Weekly plan</h2>
      <p>${Object.keys(data.plan).length ? "You've changed: " + WEEK.filter((d) => data.plan[d]).map((d) => DAY_NAMES[d]).join(", ") + "." : "You're using the original plan."}</p>
      ${Object.keys(data.plan).length ? `<button class="wide" data-do="reset-plan">Go back to the original plan</button>` : `<p class="hint">Change a workout, then tap "Use this every…" at the bottom of it.</p>`}
    </section>
    <p class="hint">Theme and font: Aseprite Default Theme by David Capello, Ilija Melentijevic and Nicolas Desilets, and Aseprite Font by David Capello. Changed for this app. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>`;
}

const bigStepper = (id, value) => `<div class="big"><button data-do="adjust" data-id="${id}" data-by="-1" aria-label="Less">−</button><b>${value}</b><button data-do="adjust" data-id="${id}" data-by="1" aria-label="More">+</button></div>`;

function exportBackup() {
  const before = [data.lastExport, data.remindAfter];
  data.lastExport = Date.now();
  data.remindAfter = null;
  try {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `workout-backup-${dateKey()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    [data.lastExport, data.remindAfter] = before;
    toast("The backup didn't work. Try again.");
    return;
  }
  save();
  draw();
  toast("Backup sent to your Downloads folder");
}

async function importBackup(file) {
  let incoming;
  try {
    incoming = cleanData(JSON.parse(await file.text()));
  } catch (error) {
    toast("That file isn't a workout backup. Look for one named workout-backup.");
    return;
  }
  const count = Object.keys(incoming.workouts).length;
  const mine = Object.keys(data.workouts).length;
  ask("Restore this backup?", `It has ${plural(count, "workout")}. It will replace the ${plural(mine, "workout")} on this phone.`, "Replace with backup", () => {
    const before = data;
    data = incoming;
    if (!save()) { data = before; return; }
    restart();
    toast("Backup restored", () => { data = before; save(); restart(); });
  });
}

function restart() {
  view = pickStart();
  current = openWorkout(view.date, view.day);
  draw();
}

// ---------------------------------------------------------------- 9 POP-UPS

let toastTimer;
function toast(message, undo) {
  undoAction = undo || null;
  const box = $("#toast");
  box.innerHTML = `<span>${esc(message)}</span>${undo ? `<button data-do="undo">Undo</button>` : ""}`;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; undoAction = null; }, undo ? 8000 : 4500);
}

function showSheet(html, full) {
  const sheet = $("#sheet");
  sheet.className = full ? "full" : "";
  sheet.innerHTML = html;
  if (!sheet.open) sheet.showModal();
}
const closeSheet = () => { if ($("#sheet").open) $("#sheet").close(); };

let askAction = null;
function ask(title, text, yes, action) {
  askAction = action;
  showSheet(`<h2>${esc(title)}</h2><p>${esc(text)}</p><button class="main wide" data-do="yes">${esc(yes)}</button><button class="wide" data-do="close-sheet">Cancel</button>`);
}

function showMenu(i) {
  const item = current.items[i];
  const unit = repWord(info(item.name));
  showSheet(`<h2>${esc(item.name)}</h2>
    <div class="row"><button data-do="swap" data-i="${i}">Swap exercise</button><a class="button" href="#history/${encodeURIComponent(item.name)}">See history</a></div>
    <div class="row"><button data-do="move" data-i="${i}" data-by="-1" ${i === 0 ? "disabled" : ""}>Move up</button>
      <button data-do="move" data-i="${i}" data-by="1" ${i === current.items.length - 1 ? "disabled" : ""}>Move down</button></div>
    <div class="line"><span>Lowest ${unit}</span>${bigStepper("lo-" + i, item.lo)}</div>
    <div class="line"><span>Top ${unit}</span>${bigStepper("hi-" + i, item.hi)}</div>
    <div class="line"><span>Rest</span>${bigStepper("rest-" + i, clock(item.rest))}</div>
    ${info(item.name).kind === "cardio" ? "" : `<p class="ask">Weight jump, in pounds</p>
    <div class="choice">${WEIGHT_STEPS.map((n) => `<button data-do="weight-step" data-i="${i}" data-n="${n}" aria-pressed="${stepOf(item.name) === n}">${n}</button>`).join("")}</div>`}
    <button class="wide" data-do="note" data-i="${i}">${data.notes[item.name] ? "Edit note" : "Add note"}</button>
    <button class="wide danger" data-do="remove" data-i="${i}">Remove exercise</button>
    <button class="main wide" data-do="close-sheet">Close</button>`);
}

function showNote(i) {
  const name = current.items[i].name;
  showSheet(`<h2>${esc(name)} note</h2>
    <textarea id="note" data-name="${esc(name)}" maxlength="500" rows="4" aria-label="Note" placeholder="Seat height, grip, what to watch for">${esc(data.notes[name] || "")}</textarea>
    <p class="hint">Saves as you type. Shows every time you do this exercise.</p>
    <button class="main wide" data-do="close-sheet">Done</button>`);
}

// Pick a date for a missed workout, or move the open workout to another date.
function showDatePicker(moving) {
  const date = moving ? current.date : dateKey(new Date(Date.now() - DAY_MS));
  showSheet(`<h2>${moving ? "Change date" : "Add a missed workout"}</h2>
    <label class="ask" for="past-date">Date</label>
    <input type="date" id="past-date" value="${date}" max="${dateKey()}">
    ${moving ? "" : `<label class="ask" for="past-day">Which workout</label>
    <select id="past-day">${WEEK.map((d) => `<option value="${d}" ${d === weekdayOf(date) ? "selected" : ""}>${DAY_NAMES[d]}: ${PLAN[d].title}</option>`).join("")}</select>`}
    <button class="main wide" data-do="${moving ? "move-date" : "open-new-past"}">${moving ? "Move workout" : "Continue"}</button>
    <button class="wide" data-do="close-sheet">Cancel</button>`);
}

function pickedDate() {
  const date = $("#past-date").value;
  if (date && date <= dateKey()) return date;
  closeSheet();
  toast("Pick today or an earlier date.");
  return null;
}

function moveWorkout() {
  const date = pickedDate();
  if (!date || date === current.date) return closeSheet();
  closeSheet();
  catchUp();
  if (data.workouts[date + "_" + current.day]) {
    return toast(`You already have a ${DAY_NAMES[current.day]} workout on ${niceDate(date)}.`);
  }
  const from = current.date;
  const move = (to) => {
    delete data.workouts[current.date + "_" + current.day];
    current = { ...current, date: to };
    view = { date: to, day: current.day, open: {}, live: to === dateKey() };
    saveWorkout();
    draw();
  };
  move(date);
  toast(`Moved to ${niceDate(date)}`, () => move(from));
}

function deleteWorkout() {
  const gone = copy(current);
  const id = gone.date + "_" + gone.day;
  const wasPast = !view.live;
  catchUp();
  delete data.workouts[id];
  save();
  setTimer(null);
  if (wasPast) {
    historyTab = "workouts";
    location.hash = "#history";
  } else {
    showWorkout(gone.date, gone.day);
    draw();
    scrollTo(0, 0);
  }
  toast(wasPast ? `Deleted ${niceDate(gone.date)}` : "Today's workout is fresh again", () => {
    catchUp();
    data.workouts[id] = gone;
    save();
    current = openWorkout(view.date, view.day);
    draw();
  });
}

function adjust(id, by) {
  if (id === "default-rest") {
    data.rest = Math.min(600, Math.max(0, data.rest + by * 15));
    save();
    return drawSettings();
  }
  const [what, i] = id.split("-");
  const item = current.items[i];
  const step = ["time", "cardio"].includes(info(item.name).kind) ? 5 : 1;
  if (what === "rest") item.rest = Math.min(600, Math.max(0, item.rest + by * 15));
  if (what === "lo") { item.lo = Math.max(1, item.lo + by * step); item.hi = Math.max(item.lo, item.hi); }
  if (what === "hi") { item.hi = Math.max(1, item.hi + by * step); item.lo = Math.min(item.lo, item.hi); }
  saveWorkout();
  drawWorkout();
  showMenu(+i);
}

let picking = null; // { swap: number or null, group }
function showPicker(swap) {
  picking = { swap, group: swap === null ? "All" : info(current.items[swap].name).group };
  const groups = ["All", ...new Set(allExercises().map((e) => e.group))];
  if (!groups.includes(picking.group)) picking.group = "All";
  showSheet(`<div class="pickhead">
      <div class="line"><h2>${swap === null ? "Add exercise" : "Swap " + esc(current.items[swap].name)}</h2><button data-do="close-sheet">Cancel</button></div>
      <input id="search" type="search" placeholder="Search ${allExercises().length} exercises" aria-label="Search exercises" autocomplete="off">
      <select id="group" aria-label="Muscle group">${groups.map((g) => `<option ${g === picking.group ? "selected" : ""}>${g}</option>`).join("")}</select>
    </div><div class="list" id="results"></div>`, true);
  $("#sheet").focus();
  drawResults();
}

function drawResults() {
  const typed = $("#search").value.trim();
  const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
  // Searching looks through every group. The menu is for browsing.
  const found = allExercises().filter((e) => (words.length ? words.every((w) => `${e.name} ${e.group} ${e.gear}`.toLowerCase().includes(w))
    : picking.group === "All" || e.group === picking.group));
  const exact = allExercises().some((e) => e.name.toLowerCase() === typed.toLowerCase());
  $("#results").innerHTML = found.map((e) => `<button data-do="pick" data-name="${esc(e.name)}"><b>${esc(e.name)}</b><small>${e.gear} · ${e.group}</small></button>`).join("") +
    (typed && !exact ? `<div class="own"><p>Not in the list? Add "${esc(typed)}" as your own:</p>
      <button data-do="own" data-kind="weight">Weight and reps</button><button data-do="own" data-kind="body">Bodyweight</button>
      <button data-do="own" data-kind="time">Seconds</button><button data-do="own" data-kind="cardio">Minutes</button></div>` : "");
}

function pickExercise(name) {
  closeSheet();
  if (picking.swap !== null) return swapExercise(picking.swap, name);
  changeWithUndo(`Added ${name}`, () => current.items.push(newItem(defaultsFor(name), current.date, current.day)));
  document.querySelector(`[data-card="${current.items.length - 1}"]`).scrollIntoView({ block: "center" });
}

// ------------------------------------------------------- 10 TAPS AND SCREENS
// Buttons carry a data-do="something" label. This list says what each one does.

const actions = {
  day: (d) => { showWorkout(dateKey(), d.day); drawWorkout(); },
  today: () => { restart(); if (current.date !== dateKey()) { showWorkout(dateKey(), weekdayOf(dateKey())); draw(); } },
  open: (d) => { view.open[d.i] = +d.s; redrawCard(+d.i); },
  close: (d) => { view.open[d.i] = -1; redrawCard(+d.i); },
  step: (d, button) => stepNumber(button),
  rir: (d) => {
    const set = current.items[d.i].sets[d.s];
    set.rir = set.rir === +d.n ? null : +d.n;
    if (set.done) delete view.open[d.i]; else view.open[d.i] = +d.s;
    saveWorkout();
    if (set.done) drawWorkout(); else redrawCard(+d.i);
  },
  done: (d) => toggleDone(+d.i, +d.s),
  bump: (d) => {
    const item = current.items[d.i];
    const by = info(item.name).kind === "assist" ? -stepOf(item.name) : stepOf(item.name);
    changeWithUndo("Weight updated. Reps are back to the low end.", () => {
      item.bumped = true;
      for (const set of item.sets) { if (set.w !== null) set.w = Math.max(0, set.w + by); set.r = item.lo; }
    });
  },
  "add-set": (d) => {
    const item = current.items[d.i];
    const from = item.sets.at(-1) || { w: null, r: item.lo };
    item.sets.push({ w: from.w, r: from.r, rir: null, done: false });
    delete view.open[d.i];
    saveWorkout();
    drawWorkout();
  },
  "del-set": (d) => changeWithUndo("Set removed", () => current.items[d.i].sets.pop()),
  menu: (d) => showMenu(+d.i),
  move: (d) => {
    const [item] = current.items.splice(+d.i, 1);
    current.items.splice(+d.i + +d.by, 0, item);
    view.open = {};
    saveWorkout();
    drawWorkout();
    showMenu(+d.i + +d.by);
  },
  remove: (d) => { closeSheet(); changeWithUndo("Exercise removed", () => current.items.splice(+d.i, 1)); },
  add: () => showPicker(null),
  note: (d) => showNote(+d.i),
  "weight-step": (d) => {
    catchUp();
    data.steps[current.items[d.i].name] = +d.n;
    save();
    drawWorkout();
    showMenu(+d.i);
  },
  "history-tab": (d) => { historyTab = d.id; draw(); },
  "add-past": () => showDatePicker(false),
  "open-new-past": () => {
    const day = $("#past-day").value;
    const date = pickedDate();
    if (!date) return;
    closeSheet();
    showWorkout(date, day);
    location.hash = "#workout";
  },
  "change-date": () => showDatePicker(true),
  "move-date": moveWorkout,
  "delete-workout": deleteWorkout,
  swap: (d) => showPicker(+d.i),
  pick: (d) => pickExercise(d.name),
  own: (d) => {
    const name = $("#search").value.trim().slice(0, 80);
    data.custom.push({ name, kind: d.kind });
    save();
    pickExercise(name);
  },
  "keep-plan": () => {
    const day = current.day;
    const before = data.plan[day];
    data.plan[day] = current.items.map((i) => ({ name: i.name, sets: i.sets.length, lo: i.lo, hi: i.hi, rest: i.rest }));
    save();
    drawWorkout();
    toast(`Saved for every ${DAY_NAMES[day]}`, () => { if (before) data.plan[day] = before; else delete data.plan[day]; save(); draw(); });
  },
  "reset-plan": () => ask("Go back to the original plan?", "Your workout history stays. Only the weekly plan changes.", "Use original plan", () => { data.plan = {}; save(); restart(); }),
  adjust: (d) => adjust(d.id, +d.by),
  theme: (d) => { catchUp(); data.theme = d.id; save(); draw(); },
  metric: (d) => { metricId = d.id; draw(); },
  "open-past": (d) => { showWorkout(d.date, d.day); location.hash = "#workout"; },
  export: exportBackup,
  import: () => $("#file").click(),
  snooze: () => { data.remindAfter = Date.now() + DAY_MS; save(); draw(); },
  install: async () => { const prompt = installPrompt; installPrompt = null; await prompt.prompt(); draw(); },
  "rest-less": () => setTimer({ ...timer, end: timer.end - 15000 }),
  "rest-more": () => { const left = (timer.end - Date.now()) / 1000 + 15; setTimer({ ...timer, end: timer.end + 15000, total: Math.max(timer.total, left) }); },
  "rest-stop": () => setTimer(null),
  undo: () => { const action = undoAction; $("#toast").hidden = true; undoAction = null; if (action) action(); },
  yes: () => { closeSheet(); askAction(); },
  "close-sheet": closeSheet,
};

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-do]");
  if (button) actions[button.dataset.do](button.dataset, button);
  else if (event.target.id === "sheet" || event.target.closest("#sheet a")) closeSheet(); // tapped outside, or followed a link
});

document.addEventListener("pointerdown", () => { lastTouch = Date.now(); updateAwake(); });

document.addEventListener("input", (event) => {
  const box = event.target;
  if (box.dataset.f) changeNumber(+box.dataset.i, +box.dataset.s, box.dataset.f, toNumber(box.value, box.dataset.f === "w" ? 2000 : 999));
  if (box.id === "search") drawResults();
  if (box.id === "note") {
    catchUp();
    if (box.value.trim()) data.notes[box.dataset.name] = box.value; else delete data.notes[box.dataset.name];
    save();
  }
});
document.addEventListener("change", (event) => {
  // Choosing a date also picks that weekday's workout. You can still change it.
  if (event.target.id === "past-date" && event.target.value && $("#past-day")) $("#past-day").value = weekdayOf(event.target.value);
  if (event.target.id === "group") { picking.group = event.target.value; $("#search").value = ""; drawResults(); }
  if (event.target.id === "file" && event.target.files[0]) { importBackup(event.target.files[0]); event.target.value = ""; }
});
// Tapping a number selects it, so typing replaces it.
document.addEventListener("focusin", (event) => { if (event.target.dataset && event.target.dataset.f && event.target.tagName === "INPUT") event.target.select(); });

function page() {
  const [name, ...rest] = location.hash.slice(1).split("/");
  let exercise = "";
  try { exercise = decodeURIComponent(rest.join("/")); } catch (error) { /* bad link, show the list */ }
  return { name: ["history", "settings"].includes(name) ? name : "workout", exercise };
}

// Colors and pictures for light and dark are at the bottom of style.css.
function applyTheme() {
  document.documentElement.dataset.theme = data.theme;
  $('meta[name="theme-color"]').content = data.theme === "dark" ? "#202125" : "#655561";
}

function draw() {
  applyTheme();
  const { name, exercise } = page();
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.hash === "#" + name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  if (name === "workout") drawWorkout();
  else if (name === "settings") drawSettings();
  else if (exercise) drawExercise(exercise);
  else drawHistoryList();
  updateAwake();
}

window.addEventListener("hashchange", () => {
  closeSheet();
  // Leaving an old workout: the Workout tab goes back to today.
  if (page().name !== "workout" && !view.live) { view = pickStart(); current = openWorkout(view.date, view.day); }
  draw();
  scrollTo(0, 0);
});
// A note may have changed, so show it on the workout screen.
$("#sheet").addEventListener("close", () => { if (page().name === "workout" && $("#note")) drawWorkout(); });
window.addEventListener("resize", () => { if (page().name === "history") draw(); });

// Coming back to the app: if it's a new day, show the new day's workout.
let hiddenOn = dateKey();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") { hiddenOn = dateKey(); return; }
  lastTouch = Date.now();
  if (hiddenOn !== dateKey()) restart();
  else if (localStorage.getItem(SAVE_NAME) !== lastSaved) reloadFromStorage();
  updateAwake();
  drawTimer();
});

// If the app is open twice, keep both copies showing the same data.
window.addEventListener("storage", (event) => {
  if (event.key === SAVE_NAME) reloadFromStorage();
});
function reloadFromStorage() {
  data = loadData();
  current = openWorkout(view.date, view.day);
  closeSheet();
  draw();
}

// If the app stays open past midnight, move on to the new day.
setInterval(() => {
  if (view.live && current.date !== dateKey() && !$("#sheet").open && pickStart().date !== current.date) restart();
}, 60000);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

draw();
drawTimer();
