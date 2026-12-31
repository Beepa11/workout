// WORKOUT LOGGER
// Sections: 1 helpers, 2 saved data, 3 workouts, 4 rest timer, 5 screen awake,
//           6 workout screen, 7 history, 8 settings and backup, 8B my split, 9 pop-ups, 10 taps

// ---------------------------------------------------------------- 1 HELPERS

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const WEEK = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
const UNITS = { lb: "Pounds", kg: "Kilograms" };
const WEIGHT_STEPS = { lb: [1, 2.5, 5, 10], kg: [0.5, 1, 2.5, 5] }; // choices for how much the + button adds
const KG = 0.45359237; // one pound in kilograms, exactly
const KM = 1.609344; // one mile in kilometers, exactly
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
// Making a date formatter is slow, so make each one once.
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const dayDate = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });
const yearDate = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
const niceDate = (key) => (key.slice(0, 4) === dateKey().slice(0, 4) ? dayDate : yearDate).format(toDate(key));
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
const UNREADABLE = "workout-logger-unreadable";
const VERSION = 2; // goes up when the saved data changes shape. cleanData updates older data.
// Every look the app has. To add one: add a line here (bar is the color of the
// phone's top bar), and give it colors and pictures at the top of style.css.
const THEMES = {
  light: { name: "Light", bar: "#655561" },
  dark: { name: "Dark", bar: "#202125" },
};

// data.plan and data.titles hold a list of exercises and a name for each day of the week. Workouts you
// save on their own are kept there too, under "s1", "s2" and so on, so the same screens can edit them.
const isSavedId = (id) => /^s\d+$/.test(id);
const emptyData = () => ({ version: VERSION, workouts: {}, plan: {}, titles: {}, inOrder: false, splits: [], custom: [], notes: {}, steps: {}, kgSteps: {}, bars: {}, unit: "lb", units: {}, distance: "mi", theme: "light", rest: 90, dayStart: 0, beep: false, lastExport: null, remindAfter: null });
let sessionIndex = null; // see sessionsOf
let lastSaved = null; // the exact text we last read or wrote, to notice changes from another open copy
let skipped = 0; // how many damaged workouts cleanData left out
let damagedText = null; // saved data with damaged parts, waiting to be copied somewhere safe
let data = loadData();

function loadData() {
  const saved = localStorage.getItem(SAVE_NAME);
  lastSaved = saved;
  sessionIndex = null;
  if (!saved) return emptyData();
  try {
    const clean = cleanData(JSON.parse(saved));
    if (skipped) damagedText = saved;
    return clean;
  } catch (error) {
    // Never throw away data we could not read. Move it to its own name, so nothing can
    // overwrite it. The workout screen shows a note for as long as it is there.
    let n = 1;
    while (localStorage.getItem(UNREADABLE + n) !== null) n++;
    localStorage.removeItem(SAVE_NAME);
    try {
      localStorage.setItem(UNREADABLE + n, saved);
      lastSaved = null;
    } catch (full) { localStorage.setItem(SAVE_NAME, saved); }
    return emptyData();
  }
}

function save() {
  sessionIndex = null;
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

// The original plan from plan.js, in the form the app saves.
function oldPlan() {
  const plan = {}, titles = {};
  for (const day of WEEK) {
    const from = OLD_PLAN[day];
    plan[day] = from ? from.list.map(([name, sets, lo, hi, rest]) => ({ name, sets, lo, hi, rest })) : [];
    if (from) titles[day] = from.title;
  }
  return { plan, titles };
}

// Checks data from storage or a backup file and keeps only what makes sense.
function cleanData(raw) {
  if (!raw || typeof raw !== "object" || !raw.workouts || typeof raw.workouts !== "object") {
    throw new Error("Not a workout backup");
  }
  if (raw.version > VERSION) throw new Error("newer");
  const clean = emptyData();
  skipped = 0;
  // Before version 2 everyone had the original plan unless they changed a day. Keep it for them.
  const old = (raw.version || 1) < 2 ? oldPlan() : null;
  if (old) Object.assign(clean, old);
  const title = (x) => (typeof x === "string" ? x.trim().slice(0, 30) : "");
  const text = (x) => (typeof x === "string" && x.trim() ? x.slice(0, 500) : "");
  const list = (x) => (Array.isArray(x) ? x : []);
  const time = (x) => (Number.isFinite(x) ? x : null);
  const cleanItem = (item) => ({
    name: String(item.name).slice(0, 80),
    lo: toNumber(item.lo, 999) ?? 8,
    hi: toNumber(item.hi, 999) ?? 12,
    rest: toNumber(item.rest, 900) ?? 90,
    ...(item.link ? { link: true } : {}), // superset with the exercise below it
  });
  for (const w of Object.values(raw.workouts)) {
    if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(w.date) || isNaN(toDate(w.date)) || !WEEK.includes(w.day) || !Array.isArray(w.items)) { skipped++; continue; }
    if (w.items.some((i) => !i || !i.name || !Array.isArray(i.sets))) skipped++; // part of it is damaged
    clean.workouts[w.date + "_" + w.day] = {
      date: w.date,
      day: w.day,
      updated: time(w.updated) ?? 0,
      ...(title(w.name) ? { name: title(w.name) } : {}), // a saved or repeated workout, instead of the plan for that day
      ...(isSavedId(w.from) ? { from: w.from } : {}),
      title: (title(w.title) === "Rest day" ? "Workout" : title(w.title)) || (old && old.titles[w.day]) || "",
      ...(text(w.note) ? { note: text(w.note) } : {}),
      ...(w.seconds > 0 && w.seconds < 86400 ? { seconds: w.seconds } : {}), // see countTime
      ...(time(w.checked) ? { checked: w.checked } : {}),
      items: list(w.items).filter((i) => i && i.name).map((i) => ({
        ...cleanItem(i),
        bumped: Boolean(i.bumped),
        sets: list(i.sets).filter(Boolean).map((s) => ({
          w: toNumber(s.w, 9999), r: toNumber(s.r, 9999), rir: toNumber(s.rir, 3), done: Boolean(s.done), ...(s.d > 0 && s.d < 2000 ? { d: s.d } : {}),
        })),
      })),
    };
  }
  const cleanPlan = (from, days, into) => {
    for (const day of days) {
      if (from.plan && Array.isArray(from.plan[day])) {
        into.plan[day] = from.plan[day].filter((i) => i && i.name).map((i) => ({ ...cleanItem(i), sets: toNumber(i.sets, 20) || 1 }));
      }
      if (from.titles && title(from.titles[day])) into.titles[day] = title(from.titles[day]);
    }
    return into;
  };
  cleanPlan(raw, [...WEEK, ...Object.keys(raw.plan || {}).filter(isSavedId)], clean);
  clean.splits = list(raw.splits).filter((x) => x && title(x.name)).map((x) => cleanPlan(x, WEEK, { name: title(x.name), inOrder: Boolean(x.inOrder), plan: {}, titles: {} }));
  clean.inOrder = Boolean(raw.inOrder);
  clean.custom = list(raw.custom).filter((c) => c && c.name).map((c) => ({
    name: String(c.name).slice(0, 80),
    kind: ["weight", "body", "assist", "time", "cardio"].includes(c.kind) ? c.kind : "weight",
    ...(LIBRARY_GROUPS.includes(c.group) ? { group: c.group } : {}),
    ...(OWN_GEAR.includes(c.gear) ? { gear: c.gear } : {}),
    ...(c.hidden ? { hidden: true } : {}), // removed from the list, but old workouts still use it
  }));
  // Notes and weight jumps are stored by exercise name.
  for (const [name, note] of Object.entries(raw.notes || {})) {
    if (typeof note === "string" && note.trim()) clean.notes[name.slice(0, 80)] = note.slice(0, 500);
  }
  for (const [name, bar] of Object.entries(raw.bars || {})) {
    if (toNumber(bar, 300) !== null) clean.bars[name.slice(0, 80)] = toNumber(bar, 300);
  }
  for (const [name, step] of Object.entries(raw.steps || {})) {
    if (WEIGHT_STEPS.lb.includes(step)) clean.steps[name.slice(0, 80)] = step;
  }
  for (const [name, step] of Object.entries(raw.kgSteps || {})) {
    if (WEIGHT_STEPS.kg.includes(step)) clean.kgSteps[name.slice(0, 80)] = step;
  }
  clean.unit = raw.unit === "kg" ? "kg" : "lb";
  clean.distance = raw.distance === "km" ? "km" : "mi";
  for (const [name, unit] of Object.entries(raw.units || {})) {
    if (unit === "lb" || unit === "kg") clean.units[name.slice(0, 80)] = unit;
  }
  clean.theme = Object.hasOwn(THEMES, raw.theme) ? raw.theme : "light";
  clean.beep = Boolean(raw.beep);
  clean.dayStart = Number.isInteger(raw.dayStart) && raw.dayStart > 0 && raw.dayStart <= 12 ? raw.dayStart : 0;
  clean.rest = toNumber(raw.rest, 900) ?? 90;
  clean.lastExport = time(raw.lastExport);
  clean.remindAfter = time(raw.remindAfter);
  return clean;
}

// --------------------------------------------------------------- 3 WORKOUTS

const LIBRARY_BY_NAME = new Map(LIBRARY.map((e) => [e.name, e]));
const asExercise = (c) => ({ ...c, group: c.group || "My exercises", gear: c.gear || "Added by you", each: /\b(single|one|1)[- ](arm|leg)/i.test(c.name), mine: true });

// Everything you can pick. If you added one that is also in the library, yours is the one that counts.
// "rare" ones stay out of the list until you type their whole name.
function allExercises() {
  const mine = data.custom.filter((c) => !c.hidden);
  const taken = new Set(mine.map((c) => c.name.toLowerCase()));
  const planned = new Set(Object.values(data.plan).flat().map((i) => i.name));
  return [...mine.map(asExercise), ...LIBRARY.filter((e) => !taken.has(e.name.toLowerCase()))
    .map((e) => (e.rare && (planned.has(e.name) || sessionsOf(e.name).length) ? { ...e, rare: false } : e))];
}
function info(name) {
  const mine = data.custom.find((c) => c.name === name);
  return mine ? asExercise(mine) : LIBRARY_BY_NAME.get(name) || { name, group: "Other", gear: "", kind: "weight", each: false };
}
// Stretches only count seconds or reps. No weight, no reps left, no "time to go up".
const isStretch = (e) => e.group === "Stretching and mobility" && e.kind !== "weight";
// Jumps are about height and clean landings, never about going close to failure.
const isJump = (e) => e.kind === "body" && /\b(jumps?|jumping lunge|hop|bound|bounding|pogo|clapping|explosive|plyometric)\b/i.test(e.name);
const isOlympic = (e) => e.group === "Full body and power" && e.gear === "Barbell" && /clean|snatch|jerk|high pull/i.test(e.name);
const isSimple = (e) => e.kind === "cardio" || isStretch(e);

// Your split: a list of exercises and a name for each day of the week. Starts empty.
const planFor = (day) => data.plan[day] || [];
// "Monday: Push", or just "Monday" for a day without a name.
const dayLabel = (day) => dayName(day) + (data.titles[day] ? ": " + data.titles[day] : planFor(day).length ? "" : ": Rest day");
// A day with nothing planned is a rest day, until you do something on it.
const titleOf = (day, items = planFor(day)) => data.titles[day] || (items.length ? "Workout" : hasPlan() ? "Rest day" : "");
const plannedDays = () => WEEK.filter((day) => planFor(day).length);
const hasPlan = () => plannedDays().length > 0;
const savedIds = () => Object.keys(data.plan).filter((id) => isSavedId(id) && (planFor(id).length || data.titles[id]));
// Never uses a number twice, because old workouts remember which saved workout they came from.
const newSavedId = (from = data) => "s" + ([...Object.keys(from.plan), ...Object.values(from.workouts).map((w) => w.from)].filter(isSavedId).reduce((most, id) => Math.max(most, +id.slice(1)), 0) + 1);
// Only the days of the week, without the saved workouts.
const weekOf = (from) => ({ inOrder: from.inOrder, plan: Object.fromEntries(WEEK.map((d) => [d, asPlan(from.plan[d] || [])])), titles: Object.fromEntries(WEEK.filter((d) => from.titles[d]).map((d) => [d, from.titles[d]])) });

// Two kinds of schedule. Fixed days: Monday's workout is always on Monday.
// In order: Day 1, Day 2, Day 3 and so on, whatever day you train. Skipping a day skips nothing.
function dayName(day) {
  if (isSavedId(day)) return "Saved workout";
  if (!data.inOrder) return DAY_NAMES[day];
  const n = (hasPlan() ? plannedDays() : WEEK).indexOf(day);
  return n < 0 ? "Empty day" : "Day " + (n + 1);
}

// Which workout belongs to this date?
function dayFor(date) {
  const days = plannedDays();
  if (!data.inOrder) return weekdayOf(date);
  if (!days.length) return WEEK[0];
  const last = workoutsDone().filter((w) => w.date < date && !w.name).pop(); // a saved workout is an extra, so your place in line stays
  if (!last) return days[0];
  return days.find((d) => WEEK.indexOf(d) > WEEK.indexOf(last.day)) || days[0];
}

// POUNDS AND KILOGRAMS. Weights and bars are always SAVED in pounds, to two decimals. That is fine enough
// that any kilogram number you type comes back exactly. Only what you see and type is converted, so
// switching back and forth never changes your history.
const unitOf = (name) => data.units[name] || data.unit;
const shown = (name, lb) => (lb === null || unitOf(name) === "lb" ? lb : Math.round(lb * KG * 100) / 100);
const toLb = (name, typed) => (typed === null || unitOf(name) === "lb" ? typed : Math.round((typed / KG) * 100) / 100);
// Changing units gives odd numbers, like 135 lb = 61.23 kg. No weights in the gym make those.
// Odd here but round in the other unit means it was converted, not typed.
const isRound = (weight) => Math.abs(weight * 4 - Math.round(weight * 4)) < 0.001;
function isOdd(name, weight) {
  const other = unitOf(name) === "kg" ? 1 / KG : KG; // turns this unit into the other one
  const near = Math.round(weight * other * 4) / 4;
  return !isRound(weight) && Math.abs(near / other - weight) < 0.006;
}
// One tap up or down. An odd number goes to the next round one.
function nudge(name, weight, by) {
  const step = stepOf(name);
  return Math.max(0, isOdd(name, weight) ? (by > 0 ? Math.ceil(weight / step) : Math.floor(weight / step)) * step : weight + step * by);
}
// Last time's weight, ready to use today. An odd one is rounded to the lighter side (for a machine
// that helps you, to more help).
function loadable(name, lb) {
  const weight = shown(name, lb);
  if (!weight || !isOdd(name, weight)) return lb;
  const easier = nudge(name, weight, info(name).kind === "assist" ? 1 : -1);
  return easier ? toLb(name, easier) : lb;
}

// How much one tap adds for this exercise, in the unit you see.
const isSmall = (name) => SMALL_STEPS.test(name) && !/machine/i.test(name);
const stepOf = (name) => (unitOf(name) === "kg" ? data.kgSteps[name] || (isSmall(name) ? 1 : 2.5) : data.steps[name] || (isSmall(name) ? 2.5 : 5));

// Distance works the same way: always SAVED in miles, to four decimals.
const shownDistance = (miles) => (!miles ? null : Math.round(miles * (data.distance === "km" ? KM : 1) * 100) / 100);
function typedDistance(value) {
  const n = toNumber(value, 999);
  return n ? Math.round((data.distance === "km" ? n / KM : n) * 10000) / 10000 : undefined;
}
// Cardio where distance makes sense. Ones you added yourself always get the box, since you may want it.
const hasDistance = (e) => e.kind === "cardio" && (Boolean(e.mine) || /^(cardio|intervals)$|run|jog|walk|sprint|treadmill|bik|cycl|spin|row|ski|elliptical|swim|stroke|hike|ruck|kayak|canoe|paddle|skat|snowshoe|assault|track/i.test(e.name) && !/skateboard/i.test(e.name));

// What we are looking at on the workout screen.
let view = pickStart();
let current = openWorkout(view.date, view.day);

// WHICH DAY IT IS. Your day can start later than midnight (data.dayStart, an hour), so a workout at
// 5 AM can still count as the day before. Use today() for anything about workouts, never dateKey().
function today() { return dayOf(Date.now()); }
function dayOf(time) {
  const d = new Date(time);
  d.setHours(d.getHours() - data.dayStart);
  return dateKey(d);
}
// In the first 4 hours of a day you may still be finishing yesterday's workout.
function lateNightDate() {
  const before = dayOf(Date.now() - 4 * 60 * 60 * 1000);
  return before === today() ? null : before;
}

// Today's workout, or the one you were already in the middle of.
function pickStart() {
  const now = today();
  const recent = Object.values(data.workouts)
    .filter((w) => w.items.some((i) => i.sets.some((s) => s.done)))
    .filter((w) => w.date === now || (w.date === lateNightDate() && Date.now() - w.updated < 3 * 60 * 60 * 1000))
    .sort((a, b) => b.updated - a.updated)[0];
  return recent ? { date: recent.date, day: recent.day, open: {}, live: true } : { date: now, day: dayFor(now), open: {}, live: true };
}

function openWorkout(date, day) {
  const id = date + "_" + day;
  if (data.workouts[id]) return data.workouts[id];
  // Not started yet: build it from the plan. It is stored once you change something.
  return { date, day, updated: 0, title: titleOf(day), items: planFor(day).map((p) => newItem(p, date, day)) };
}

// If the app is also open in a Chrome tab, start from whatever that copy saved,
// so an old copy can never wipe newer workouts.
function catchUp() {
  if (localStorage.getItem(SAVE_NAME) !== lastSaved) data = loadData();
}

// Undo would also wipe any newer change, so stop offering it.
function dropUndo() {
  if (undoAction) { undoAction = null; $("#toast").hidden = true; }
}

const isStarted = (w) => w.items.some((i) => i.sets.some((s) => s.done));
// A workout takes its name from your split until you check the first set. Then it keeps it,
// so renaming a day later doesn't rename what you already did.
function nameWorkout() {
  if (current.name) current.title = current.name;
  else if (view.live && (!isStarted(current) || ["", "Workout", "Rest day"].includes(current.title))) current.title = titleOf(current.day, current.items);
}

function saveWorkout() {
  dropUndo();
  catchUp();
  current.updated = Date.now();
  nameWorkout();
  data.workouts[current.date + "_" + current.day] = current;
  if (save() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}

// Every past session of one exercise, oldest first. Only checked sets count.
// Looking through years of workouts takes time, so the answers are kept until the next save.
function sessionsOf(name) {
  if (!sessionIndex) {
    sessionIndex = new Map();
    const all = Object.values(data.workouts).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.updated - b.updated));
    for (const w of all) {
      for (const name of new Set(w.items.map((i) => i.name))) {
        const items = w.items.filter((i) => i.name === name);
        const sets = items.flatMap((i) => i.sets.filter((s) => s.done));
        if (!sets.length) continue;
        if (!sessionIndex.has(name)) sessionIndex.set(name, []);
        sessionIndex.get(name).push({ date: w.date, day: w.day, updated: w.updated, sets, items });
      }
    }
  }
  return sessionIndex.get(name) || [];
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
    return { w: before ? loadable(p.name, before.w) : null, r: before ? before.r : p.lo, rir: null, done: false, ...(before && before.d ? { d: before.d } : {}) };
  });
  return { name: p.name, lo: p.lo, hi: p.hi, rest: p.rest, ...(p.link ? { link: true } : {}), bumped: false, sets };
}

function defaultsFor(name) {
  const { kind } = info(name);
  if (kind === "cardio") return { name, sets: 1, lo: 20, hi: 20, rest: data.rest };
  if (isStretch(info(name))) return { name, sets: 2, lo: kind === "time" ? 30 : 10, hi: kind === "time" ? 30 : 10, rest: 0 };
  if (kind === "time") return { name, sets: 3, lo: 30, hi: 45, rest: data.rest };
  // Few reps for jumps and Olympic lifts, so every one stays sharp (nasm.org box jumps, NSCA weightlifting position statement).
  if (isJump(info(name)) || isOlympic(info(name))) return { name, sets: 3, lo: 3, hi: 5, rest: data.rest };
  return { name, sets: 3, lo: 8, hi: 12, rest: data.rest };
}

// The "add weight" rule: every set reached the top reps with 1 or more left.
// Returns "up", "ask" (reps left were not filled in) or null.
function progress(item) {
  if (isSimple(info(item.name)) || isJump(info(item.name)) || !item.sets.length) return null;
  if (!item.sets.every((s) => s.done && s.r !== null && s.r >= item.hi)) return null;
  if (info(item.name).kind === "time") return "up"; // you can't have reps left on a hold
  if (item.sets.some((s) => s.rir === 0)) return null;
  return item.sets.some((s) => s.rir === null) ? "ask" : "up";
}

// SUPERSETS: exercises done back to back, resting only after each round.
// "link" on an exercise ties it to the one below it. Returns the places of the whole group.
function groupOf(list, i) {
  let from = i, to = i;
  while (from > 0 && list[from - 1].link) from--;
  while (to < list.length - 1 && list[to].link) to++;
  return Array.from({ length: to - from + 1 }, (_, n) => from + n);
}
// After moving or removing exercises, only keep the ties that are still next to each other.
function keepLinks(before, after) {
  after.forEach((item, n) => {
    if (item.link && (!after[n + 1] || after[n + 1] !== before[before.indexOf(item) + 1])) delete item.link;
  });
  return after;
}
const linkButton = (list, i, act, at) => (list.length < 2 ? "" :
  `<button class="wide" data-do="${act}" ${at} ${i === list.length - 1 ? "disabled" : ""}>${list[i].link ? "Undo superset" : "Superset with next"}</button>`);

// Every tip in the app must be true. This one follows the American College of Sports Medicine:
// go up 2 to 10% once you could do a rep or two more than planned (pubmed.ncbi.nlm.nih.gov/19204579).
// A jump over 10% gets a gentler tip.
function harderText(name, when, sets = []) {
  const e = info(name);
  if (e.kind === "assist") return `Use ${stepOf(name)} ${unitOf(name)} less help ${when}.`;
  if (HARDER_TIPS[name]) return HARDER_TIPS[name];
  if (/negatives/i.test(name)) return "Lower more slowly.";
  if (/^foot-assisted/i.test(name)) return "Use less help from your feet.";
  if (/^band-assisted/i.test(name)) return "Switch to a lighter band.";
  if (e.gear === "Band") return "Use a stronger band.";
  if (e.kind === "body") return "Add a little weight, or pick a harder version.";
  if (e.kind === "time") return isLoaded(e) ? `Add weight or go longer ${when}.` : `Go a little longer ${when}.`;
  const weight = Math.min(...sets.map((s) => shown(name, s.w) || Infinity));
  return `Add ${stepOf(name)} ${unitOf(name)} ${when}${stepOf(name) > weight * 0.1 ? ", or do more reps first if that's too big a jump" : ""}.`;
}

// Did this set beat everything before it? Same weight with more reps counts too.
function isBest(e, set, before) {
  if (!set.done || !set.r || isSimple(e) || !before.length) return false;
  if ((e.kind === "weight" || e.kind === "assist") && set.w === null) return false;
  const load = (s) => (e.kind === "assist" ? -1 : 1) * (s.w ?? 0);
  return !before.some((s) => s.r && load(s) >= load(set) && s.r >= set.r) &&
    (load(set) > Math.max(...before.map(load)) || before.some((s) => load(s) === load(set)));
}
// Every set of this exercise done before set number "s" of this workout.
function setsBefore(item, s) {
  const old = sessionsOf(item.name).filter((x) => x.date < current.date).flatMap((x) => x.sets);
  return old.length ? [...old, ...item.sets.slice(0, s).filter((x) => x.done)] : [];
}
function bestsIn(item) {
  const e = info(item.name);
  return item.sets.filter((set, s) => set.done && isBest(e, set, setsBefore(item, s)));
}

const PLATE_GEAR = ["Barbell", "EZ bar", "Trap bar", "Safety bar", "Football bar", "Cambered bar", "Axle bar", "Log", "Smith machine", "Dumbbell"];
const takesPlates = (e) => PLATE_GEAR.includes(e.gear) && ["weight", "time"].includes(e.kind) && !isSimple(e) && !/landmine|t-bar|meadows/i.test(e.name);
// What the bar or dumbbell handle weighs. A normal barbell is 45 lb, or 20 kg. Other bars vary
// too much to guess, so nothing shows until you fill it in: bars in the plate picker, dumbbell handles in the ••• menu.
const normalBar = (name) => (unitOf(name) === "kg" ? 20 : 45);
function barOf(e) {
  const mine = data.bars[e.name];
  if (mine === undefined) return e.gear === "Barbell" ? normalBar(e.name) : null;
  return [45, 44.09].includes(mine) ? normalBar(e.name) : shown(e.name, mine); // gyms use these two as the same bar
}
const PLATES = { lb: [45, 35, 25, 10, 5, 2.5, 1.25], kg: [25, 20, 15, 10, 5, 2.5, 1.25] };
// The plates on one side, biggest first. Null when no plates add up to that weight.
function platesFor(e, w, bar) {
  let left = (w - bar) / 2;
  const plates = [];
  for (const plate of PLATES[unitOf(e.name)]) while (left >= plate) { plates.push(plate); left -= plate; }
  return left ? null : plates;
}
const platesButton = (e, lb) => platesText(e, lb) || "Add up my plates";
// In words. Empty when they can't add up to that weight.
function platesText(e, lb) {
  const w = shown(e.name, lb);
  const bar = takesPlates(e) ? barOf(e) : null;
  if (bar === null || w === null) return "";
  // Someone who types 0, or only the plates, forgot the bar.
  if (w < bar) { const part = e.gear === "Dumbbell" ? "handle" : "bar"; return `Count the ${part} too. Just the ${part} is ${bar} ${unitOf(e.name)}.`; }
  if (!w) return "";
  const what = bar ? `${bar} ${unitOf(e.name)} ${e.gear === "Dumbbell" ? "handle" : "bar"}` : "";
  if (w === bar) return `Just the ${what}`;
  const plates = platesFor(e, w, bar);
  return !plates ? "" : `${what}${what && ", "}${plates.join(" + ")} each side`;
}

// A farmer's carry holds real weight. A plank only has weight added to your body.
const isLoaded = (e) => e.kind === "weight" || (e.kind === "time" && [...PLATE_GEAR, "Kettlebell", "Plate", "Cable", "Machine", "Sandbag", "Sled", "Strongman", "Medicine ball"].includes(e.gear));

// Lifts where you hold a single dumbbell or kettlebell. The others say "lb per dumbbell".
const isOneWeight = (e) => !/double|two-arm|gorilla|mixed/i.test(e.name) && (/\b(single|one|1)-arm|goblet|bottoms-up/i.test(e.name) || (e.gear === "Kettlebell"
  ? !/farmer|lunge|split squat|step-up|curl|shrug|carry|march|bench press|floor press|romanian|calf|front squat|thruster|jump squat|z press|seated|skull|complex|long cycle/i.test(e.name)
  : /pullover|swing|concentration|turkish|windmill|woodchop|side bend|russian twist|suitcase (carry|march)|waiter|hip thrust|glute bridge|frog pump|kickback$|leg curl|leg extension|preacher curl|snatch|^(seated )?dumbbell overhead (triceps )?extension|external rotation|leaning lateral|powell|trap-3|plank drag|jefferson|clamshell|single-leg|pronation|supination|deviation|cross-body dumbbell|kroc|deadstop|tripod|split-stance|elbow-out|bird dog|sumo dumbbell|counterbalance/i.test(e.name)));

const repWord = (e) => ({ time: "sec", cardio: "min" })[e.kind] || "reps";

// "8 reps each leg". Says "side" when it isn't clearly one leg or one arm.
const LEG_GROUPS = ["Quads and legs", "Hamstrings and glutes", "Calves"];
const sideOf = (e) => (/\b(single|one|1)-arm/i.test(e.name) ? "arm" : (LEG_GROUPS.includes(e.group) && !/\bwalk\b|lateral step$/i.test(e.name)) || /\b(single|one|1)-leg/i.test(e.name) ? "leg" : "side");

// "135 lb × 5"
function setText(e, s) {
  const reps = s.r === null ? "–" : s.r;
  if (e.kind === "cardio") return reps + " min" + (s.d ? ` · ${shownDistance(s.d)} ${data.distance}` : "");
  const amount = e.kind === "time" ? reps + " sec" : reps;
  const unit = unitOf(e.name), weight = shown(e.name, s.w);
  if (e.kind === "assist") return `${weight ?? "–"} ${unit} help × ${amount}`;
  if (!s.w) {
    if (e.kind === "weight" && e.gear !== "Band") return `– ${unit} × ${amount}`;
    return e.kind === "time" ? amount : plural(reps, "rep");
  }
  return `${isLoaded(e) ? "" : "+"}${weight} ${unit} × ${amount}`;
}
const leftText = (s) => (s.rir === null ? "" : `, ${s.rir === 3 ? "3+" : s.rir} left`);

function targetText(item) {
  const e = info(item.name);
  const range = item.lo === item.hi ? item.lo : item.lo + "–" + item.hi;
  if (e.kind === "cardio") return `Aim for ${range} minutes`;
  return `${plural(item.sets.length, "set")} of ${range} ${repWord(e)}${e.each ? " each " + sideOf(e) : ""}`;
}

// The parts of a workout that make it a plan: exercises, sets, reps and rest. Not the weights.
const asPlan = (items) => items.map((i) => ({ name: i.name, sets: Array.isArray(i.sets) ? i.sets.length : i.sets, lo: i.lo, hi: i.hi, rest: i.rest, ...(i.link ? { link: true } : {}) }));
const samePlan = (a, b) => JSON.stringify(asPlan(a)) === JSON.stringify(asPlan(b));
// The plan today's workout came from: a saved workout, or this day of your split.
const sourceOf = (w) => (w.from && data.plan[w.from] ? w.from : w.day);
const changedFromPlan = () => !samePlan(current.items, planFor(sourceOf(current)));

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

// Two short game-like beeps. The phone only allows sound after a tap, so the
// sound is set up when you check a set.
let sound = null;
function readySound() {
  if (!data.beep || !window.AudioContext) return;
  sound = sound || new AudioContext();
  sound.resume().catch(() => {});
}
function beep() {
  if (!data.beep || !sound) return;
  [0, 0.2].forEach((wait, n) => {
    const note = sound.createOscillator(), volume = sound.createGain();
    note.type = "square";
    note.frequency.value = n ? 988 : 659;
    volume.gain.value = 0.15;
    note.connect(volume).connect(sound.destination);
    note.start(sound.currentTime + wait);
    note.stop(sound.currentTime + wait + 0.15);
  });
}

// "set" remembers which set started the timer, so unchecking it can stop the timer.
function startRest(seconds, set) {
  readySound();
  if (seconds > 0) setTimer({ end: Date.now() + seconds * 1000, total: seconds, rang: false, set });
}

// HOLD TIMER: for planks, carries and stretches. Gives you 5 seconds to get in place, then counts
// up and buzzes when you reach the seconds on that set. Stop saves the time.
const GET_READY = 5;
const holdIs = (i, s) => Boolean(timer && timer.hold && timer.name === current.items[i].name && timer.s === s && timer.date === current.date && timer.day === current.day);
const holdTime = () => Math.floor((Date.now() - timer.from) / 1000);
function startHold(i, s) {
  const item = current.items[i];
  readySound();
  setTimer({ hold: true, from: Date.now() + GET_READY * 1000, goal: item.sets[s].r || item.lo, name: item.name, s, date: current.date, day: current.day });
  redrawCard(i);
}
// Puts the time in the set. For one side at a time, you still tap Done after the other side.
function stopHold() {
  const { name, s, date, day } = timer;
  const time = Math.min(999, holdTime());
  if (current.date !== date || current.day !== day) showWorkout(date, day);
  const i = current.items.findIndex((item) => item.name === name && item.sets[s]);
  setTimer(null);
  if (page().name !== "workout") location.hash = "#workout";
  if (i < 0) return drawWorkout();
  const set = current.items[i].sets[s];
  if (time > 0) set.r = time;
  if (time > 0 && !set.done && !info(name).each) return toggleDone(i, s);
  if (time > 0) saveWorkout();
  drawWorkout();
  if (time > 0 && !set.done) toast("Time saved. Tap Done after the other side.");
}
function drawHold(box) {
  const time = holdTime();
  if (time > 999) { setTimer(null); return; } // forgotten
  const mode = time < 0 ? "ready" : "hold";
  const buzz = (pattern) => { if (document.visibilityState !== "visible") return; if (navigator.vibrate) navigator.vibrate(pattern); beep(); };
  if (mode === "hold" && !timer.began) { timer.began = true; if (time < 2) buzz(150); }
  if (time >= timer.goal && !timer.rang) { timer.rang = true; if (time < timer.goal + 2) buzz([400, 150, 700]); }
  if (box.hidden || box.dataset.mode !== mode) {
    box.hidden = false;
    box.dataset.mode = mode;
    box.innerHTML = `<div class="drain"></div><div class="time"><small></small><b></b></div><button data-do="hold-stop">${mode === "ready" ? "Cancel" : "Stop"}</button>`;
  }
  box.querySelector("small").textContent = mode === "ready" ? "Get ready" : time < timer.goal ? "Hold" : "Goal reached";
  box.querySelector("b").textContent = mode === "ready" ? -time : clock(time);
  box.querySelector(".drain").style.width = Math.round(Math.min(1, Math.max(0, time) / timer.goal) * box.clientWidth) + "px";
}

function drawTimer() {
  const box = $("#timer");
  if (!timer) { box.hidden = true; return; }
  if (timer.hold) return drawHold(box);
  const left = Math.ceil((timer.end - Date.now()) / 1000);
  if (left <= -20) { setTimer(null); return; } // clear the "rest over" message

  if (left <= 0 && !timer.rang && document.visibilityState === "visible") {
    timer.rang = true;
    if (navigator.vibrate) navigator.vibrate([400, 150, 400, 150, 700]);
    beep();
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
    (current.date === today() || current.date === lateNightDate()) && !workoutFinished() && Date.now() - lastTouch < 30 * 60 * 1000;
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
  nameWorkout();
  const isPast = current.date !== today();
  const sets = current.items.flatMap((i) => i.sets);
  const done = sets.filter((s) => s.done).length;

  const next = dayFor(today());
  const strip = data.inOrder && hasPlan() ? plannedDays() : WEEK;
  const days = strip.map((day) => `
    <button class="day ${day === current.day ? "on" : ""}" data-do="day" data-day="${day}"
      aria-pressed="${day === current.day}" ${day === next ? `aria-current="date"` : ""}>
      ${data.inOrder && hasPlan() ? plannedDays().indexOf(day) + 1 : DAY_NAMES[day].slice(0, 3)}${day === next ? "<i></i>" : ""}
    </button>`).join("");

  $("#screen").innerHTML = `
    ${isPast
      ? `<a class="back" href="#workout" data-do="today">‹ Today</a>`
      : data.inOrder && !hasPlan() ? "" : `<div class="days">${days}</div>`}
    <header class="top">
      <div><h1>${isPast ? niceDate(current.date) : dayName(current.day)}</h1><p>${esc(current.title || (isPast ? dayName(current.day) : ""))}</p></div>
      ${sets.length ? `<p class="count">${done}/${sets.length} sets</p>` : ""}
      ${isPast || hasPlan() || isSaved() || current.items.length ? `<button class="icon" data-do="day-menu" aria-label="Options for this workout">•••</button>` : ""}
    </header>
    ${current.note ? `<button class="mynote" data-do="workout-note">${esc(current.note)}</button>` : ""}
    ${isPast ? "" : damagedNote() + installNote() + backupNote()}
    ${current.items.length ? current.items.map((_, i) => cardHtml(i)).join("")
      : hasPlan() || isPast ? `<div class="empty"><h2>Nothing planned</h2><p>Pick another day above, or add an exercise.</p></div>`
      : `<div class="empty"><h2>No split yet</h2><p>Plan your week once and each day fills itself in. Or just add exercises as you go.</p>
         <a class="button main wide" href="#plan">Build my split</a></div>`}
    ${workoutFinished() ? finishedHtml() : ""}
    <button class="wide" data-do="add">Add exercises</button>
    ${!current.items.length && canRepeat() ? `<button class="wide" data-do="repeat">Repeat a workout</button>` : ""}
    ${isPast ? "" : changedHtml()}`;
  updateAwake();
}

// When today's workout is not what was planned: keep the change, or save it as its own workout.
function changedHtml() {
  if (!current.items.length || !changedFromPlan()) return "";
  if (sourceOf(current) !== current.day) {
    return `<div class="note"><p>This is different from your saved ${esc(titleOf(current.from))}.</p><button data-do="update-saved">Update the saved one</button></div>`;
  }
  const known = savedIds().some((id) => samePlan(planFor(id), current.items));
  if (current.name && known) return "";
  return `<div class="note"><p>${planFor(current.day).length && !current.name ? "You changed this workout, just for today." : "This workout is just for today."}</p>
    ${current.name ? "" : `<button data-do="keep-plan">${data.inOrder ? "Always use this for" : "Use this every"} ${dayName(current.day)}</button>`}
    ${known ? "" : `<button data-do="save-workout">Save it to use again</button>`}</div>`;
}

// Has anything been changed in this workout yet?
const isSaved = () => Boolean(data.workouts[current.date + "_" + current.day]);

function finishedHtml() {
  const ups = current.items.filter((i) => progress(i) === "up");
  const bests = current.items.flatMap((i) => { const e = info(i.name); const b = bestsIn(i); return b.length ? [{ name: i.name, text: setText(e, bestSet(e, b)) }] : []; });
  return `<div class="note good"><h2>Workout complete</h2><p>${plural(current.items.flatMap((i) => i.sets).length, "set")}${lengthOf(current) ? ` in ${lengthOf(current)}` : ""}, all saved.</p>
    ${bests.length ? `<p>New best:</p><ul>${bests.map((b) => `<li><b>${esc(b.name)}</b>. ${b.text}</li>`).join("")}</ul>` : ""}
    ${ups.length ? `<p>Ready to go up next time:</p><ul>${ups.map((i) => `<li><b>${esc(i.name)}</b>. ${harderText(i.name, "next time", i.sets)}</li>`).join("")}</ul>`
      : ""}
    ${current.note ? "" : `<button data-do="workout-note">Add a note</button>`}</div>`;
}

// Only one exercise is open at a time: the one you tapped, or the next one to do.
function isOpen(i) {
  if (view.focus !== undefined) return view.focus === i;
  return i === current.items.findIndex((item) => !isFinished(item));
}
const isFinished = (item) => item.sets.length > 0 && item.sets.every((s) => s.done);

// A closed exercise is one line: what you did today, or last time, or the plan.
function closedCardHtml(i) {
  const item = current.items[i];
  const e = info(item.name);
  const done = item.sets.filter((s) => s.done);
  const last = lastSession(item.name, current.date, current.day);
  const text = done.length ? shortSets(e, done) : last ? `Last: ${shortSets(e, last.sets)}` : targetText(item);
  return `<button class="closed ${isFinished(item) ? "finished" : ""}" data-card="${i}" data-do="focus" data-i="${i}" aria-expanded="false">
    <span><b>${esc(item.name)}</b><small>${groupOf(current.items, i).length > 1 ? "Superset · " : ""}${text}</small></span>
    ${done.length && !isFinished(item) ? `<span>${done.length}/${item.sets.length}</span>` : ""}</button>`;
}

// "135 lb × 5, 5, 4". Falls back to the best set when the weights are different.
function shortSets(e, sets) {
  const same = sets.every((s) => s.w === sets[0].w);
  if (!same) return `${setText(e, bestSet(e, sets))} best of ${sets.length}`;
  const first = setText(e, sets[0]);
  if (sets.length === 1 || e.kind === "cardio") return first;
  const all = sets.map((s) => s.r ?? "–").join(", ");
  if (sets[0].w && first.includes("×")) return first.replace(/× .*/, `× ${all}`) + (e.kind === "time" ? " sec" : "");
  return `${all} ${repWord(e)}`;
}

// The set that shows its buttons: the one you tapped, or the next one to do.
function openSet(item, i) {
  if (view.open[i] !== undefined) return view.open[i];
  return item.sets.findIndex((s) => !s.done);
}

function cardHtml(i) {
  if (!isOpen(i)) return closedCardHtml(i);
  const item = current.items[i];
  const e = info(item.name);
  const last = lastSession(item.name, current.date, current.day);

  let tip = "";
  const now = progress(item);
  if (now === "up") tip = `<div class="tip"><p><b>Time to go up.</b> ${harderText(item.name, "next time", item.sets)}</p></div>`;
  else if (now === "ask") tip = `<div class="tip"><p>You hit the top reps on every set. Fill in reps left to see if it's time to go up.</p></div>`;
  else if (last && !item.bumped && !weightChanged(item, last) && !item.sets.some((s) => s.done) && last.items.every((x) => ["up", "ask"].includes(progress(x)))) {
    const sure = last.items.every((x) => progress(x) === "up");
    const canApply = !HARDER_TIPS[item.name] && (e.kind === "weight" || e.kind === "assist") && last.sets.some((s) => s.w !== null);
    tip = `<div class="tip"><p>${sure ? `<b>Time to go up.</b> ${harderText(item.name, "today", last.sets)}` : "You hit the top reps on every set last time. If you had a rep or two left, go up today."}</p>
      ${canApply ? `<button data-do="bump" data-i="${i}">${e.kind === "assist" ? "−" : "+"}${stepOf(item.name)} ${unitOf(item.name)}</button>` : ""}</div>`;
  }

  const bests = bestsIn(item);
  return `<section class="card ${isFinished(item) ? "finished" : ""}" data-card="${i}">
    <div class="cardtop">
      <button class="cardname" data-do="focus" data-i="${i}" aria-expanded="true"><h2>${esc(item.name)}</h2><p>${groupOf(current.items, i).length > 1 ? "Superset · " : ""}${targetText(item)}</p></button>
      <button class="icon" data-do="menu" data-i="${i}" aria-label="Options for ${esc(item.name)}">•••</button>
    </div>
    ${data.notes[item.name] ? `<button class="mynote" data-do="note" data-i="${i}">${esc(data.notes[item.name])}</button>` : ""}
    ${tip}
    ${item.sets.map((set, s) => setHtml(i, s, e, last, bests.includes(set))).join("")}
    <div class="setcount">
      <button data-do="del-set" data-i="${i}" ${item.sets.length < 2 ? "disabled" : ""}>Remove set</button>
      <button data-do="add-set" data-i="${i}">Add set</button>
    </div>
  </section>`;
}

// The small line under a set. Last time is left out when it's the same numbers again.
function setNote(e, set, before, best) {
  const same = before && setText(e, before) === setText(e, set) && (!set.done || before.rir === set.rir);
  if (best) return "<strong>New best</strong>";
  return before && !same ? `Last: ${setText(e, before)}${leftText(before)}` : "";
}

function setHtml(i, s, e, last, best) {
  const item = current.items[i];
  const set = item.sets[s];
  const before = lastSet(last, s);
  const lastText = before ? `Last: ${setText(e, before)}${leftText(before)}` : "";
  const at = `data-i="${i}" data-s="${s}"`;
  const label = e.kind === "cardio" ? "Time" : "Set " + (s + 1);

  if (openSet(item, i) !== s) {
    return `<div class="set ${set.done ? "done" : ""}">
      <button class="summary" data-do="open" ${at}>
        <span class="n">${label}</span>
        <span><b data-sum="${s}">${setText(e, set)}${set.done ? leftText(set) : ""}</b>
        <small data-note="${s}">${setNote(e, set, before, best)}</small></span>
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
  const weightName = unitOf(e.name) + (e.kind === "assist" ? " of help" : !isLoaded(e) ? " added" : ["Dumbbell", "Kettlebell"].includes(e.gear) && !isOneWeight(e) ? " per " + e.gear.toLowerCase() : "");

  return `<div class="set open ${set.done ? "done" : ""}">
    <button class="openhead" data-do="close" ${at}><b>${label}</b><span>${lastText}</span></button>
    <div class="steppers ${isSimple(e) && !hasDistance(e) ? "one" : ""}">
      ${isSimple(e) ? "" : stepper("w", weightName, shown(e.name, set.w), "decimal")}
      ${stepper("r", { time: "seconds", cardio: "minutes" }[e.kind] || "reps", set.r, "numeric")}
      ${hasDistance(e) ? stepper("d", data.distance === "km" ? "km" : "miles", shownDistance(set.d), "decimal") : ""}
    </div>
    ${takesPlates(e) && (barOf(e) !== null || e.gear !== "Dumbbell") ? `<button class="wide plates" data-do="plates" ${at}>${platesButton(e, set.w)}</button>` : ""}
    <div class="finish">
      ${e.kind === "time" && isNow() ? `<button class="holdbtn" data-do="${holdIs(i, s) ? "hold-stop" : "hold"}" ${at}>${holdIs(i, s) ? "Stop timer" : "Start timer"}</button>` : ""}
      ${isSimple(e) || isJump(e) || e.kind === "time" ? "" : `<div class="rir" role="group" aria-label="Reps left in the tank"><span>Reps left in the tank</span>
        ${[0, 1, 2, 3].map((n) => `<button data-do="rir" data-n="${n}" ${at} aria-pressed="${set.rir === n}">${n === 3 ? "3+" : n}</button>`).join("")}</div>`}
      <button class="donebtn" data-do="done" ${at} role="checkbox" aria-checked="${set.done}"><i>${set.done ? "✓" : ""}</i>Done</button>
    </div>
  </div>`;
}

// Did you already pick a different weight from last time?
function weightChanged(item, last) {
  return item.sets.some((s, n) => (s.w ?? 0) !== (loadable(item.name, lastSet(last, n).w) ?? 0));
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
  const last = lastSession(item.name, current.date, current.day);
  const bests = bestsIn(item);
  item.sets.forEach((set, n) => {
    const note = card.querySelector(`[data-note="${n}"]`);
    if (note) note.innerHTML = setNote(e, set, lastSet(last, n), bests.includes(set));
    const text = card.querySelector(`[data-sum="${n}"]`);
    if (text) text.textContent = setText(e, set) + (set.done ? leftText(set) : "");
  });
  const box = card.querySelector(`input[data-f="${field}"][data-s="${s}"]`);
  if (box && box !== document.activeElement) box.value = (field === "w" ? shown(item.name, value) : field === "d" ? shownDistance(value) : value) ?? "";
  const plates = card.querySelector(".plates");
  if (plates && field === "w") plates.textContent = platesButton(e, value);
  // You changed the weight yourself, so take away the "+5" button.
  const bump = card.querySelector('[data-do="bump"]');
  if (bump && field === "w") bump.closest(".tip").remove();
}

// A weight in the unit you see, turned into what gets saved.
const typedWeight = (name, value, most = 2000) => toNumber(toLb(name, toNumber(value, 9999)), most);

function stepNumber(button) {
  const { i, s, f, by } = button.dataset;
  const e = info(current.items[i].name);
  const now = current.items[i].sets[s][f];
  document.activeElement.blur();
  if (f === "w") {
    // Start at the empty bar.
    const next = now === null && by > 0 && e.gear === "Barbell" && takesPlates(e) ? barOf(e) || normalBar(e.name) : nudge(e.name, shown(e.name, now) ?? 0, +by);
    return changeNumber(+i, +s, f, typedWeight(e.name, next));
  }
  if (f === "d") return changeNumber(+i, +s, f, typedDistance(Math.max(0, (shownDistance(now) ?? 0) + 0.1 * by)));
  const step = e.kind === "time" || e.kind === "cardio" ? 5 : 1;
  changeNumber(+i, +s, f, toNumber((now ?? 0) + step * by, 999));
}

// Is this workout happening now, not an old one?
const isNow = () => current.date === today() || current.date === lateNightDate();

// HOW LONG IT TOOK: the time between checking sets, added up. A gap of over an hour doesn't count,
// so a set you forgot and check at home doesn't add hours. Long cardio gets the time it needs.
function countTime(item, set) {
  const gap = (Date.now() - current.checked) / 1000;
  const most = 3600 + (info(item.name).kind === "cardio" ? (set.r || 0) * 60 : 0);
  if (gap >= 1 && gap < most) current.seconds = Math.round((current.seconds || 0) + gap);
  current.checked = Date.now();
}
// Under 5 minutes it's most likely someone filling in a workout afterwards, so say nothing.
function lengthOf(w) {
  const min = Math.round((w.seconds || 0) / 60);
  return min < 5 ? "" : min < 60 ? min + " min" : `${Math.floor(min / 60)} h ${min % 60} min`;
}

function toggleDone(i, s) {
  const item = current.items[i];
  const timerId = item.name + "-" + s; // by name, so it still matches if you reorder exercises
  const set = item.sets[s];
  // No rest timer when you are only fixing an old workout.
  const live = isNow();
  if (timer && timer.hold && live) {
    if (holdIs(i, s) && !set.done && !info(item.name).each && holdTime() > 0) set.r = Math.min(999, holdTime()); // tapped Done instead of Stop
    setTimer(null);
  }
  set.done = !set.done;
  if (set.done && live) countTime(item, set);
  delete view.open[i];
  // Finished this exercise? Move on to the next one that isn't.
  const next = [...current.items.keys()].map((n) => (i + n) % current.items.length).find((n) => !isFinished(current.items[n]));
  // In a superset, go to whoever has done the fewest sets. Rest only when the round is over.
  const count = (n) => current.items[n].sets.filter((x) => x.done).length;
  const partner = groupOf(current.items, i).filter((n) => !isFinished(current.items[n])).sort((a, b) => count(a) - count(b) || a - b)[0];
  const midRound = partner !== undefined && count(partner) < count(i);
  view.focus = set.done && live ? partner ?? next : i;
  saveWorkout();
  if (set.done) {
    if (workoutFinished()) setTimer(null);
    else if (live && midRound) setTimer(null);
    else if (live && info(item.name).kind !== "cardio") startRest(item.rest, timerId);
    if (info(item.name).kind === "weight" && info(item.name).gear !== "Band" && !set.w) toast("No weight on that set");
  } else if (timer && timer.set === timerId) {
    setTimer(null); // checked by accident
  }
  drawWorkout();
  if (view.focus !== i && view.focus !== undefined) $(`[data-card="${view.focus}"]`).scrollIntoView({ block: "nearest" });
}

function showWorkout(date, day) {
  view = { date, day, open: {}, live: date === today() }; // live: a workout happening now, not an old one
  current = openWorkout(date, day);
}

// Remembers the workout, makes a change, and offers Undo.
function changeWithUndo(message, change) {
  const before = copy(current);
  const { live } = view;
  const wasSaved = isSaved();
  change();
  view.open = {};
  saveWorkout();
  drawWorkout();
  toast(message, () => {
    current = before;
    view = { date: before.date, day: before.day, open: {}, live };
    saveWorkout();
    // It was untouched before, so don't leave an empty workout in the history.
    if (!wasSaved) { delete data.workouts[before.date + "_" + before.day]; save(); }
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
    if (old.link) fresh.link = true;
    // Sets you already did stay in your history under the old exercise.
    view.focus = doneSets.length ? i + 1 : i;
    if (doneSets.length) current.items.splice(i, 1, { ...old, sets: doneSets }, fresh);
    else current.items.splice(i, 1, fresh);
  });
}

// ---------------------------------------------------------------- 7 HISTORY

let historyTab = "exercises";
let workoutsShown = 30; // older ones appear when you tap "Show older"

function drawHistoryList() {
  const tabs = [["exercises", "Exercises"], ["workouts", "Workouts"]].map(([id, label]) =>
    `<button data-do="history-tab" data-id="${id}" aria-pressed="${historyTab === id}">${label}</button>`).join("");
  $("#screen").innerHTML = `<header class="top"><h1>History</h1></header>
    <div class="choice">${tabs}</div>
    ${historyTab === "workouts" ? workoutListHtml() : exerciseListHtml()}`;
}

function exerciseListHtml() {
  sessionsOf(""); // fills the index
  const rows = [...sessionIndex].map(([name, sessions]) => ({ name, sessions }))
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

// A month at a glance. Days you trained are filled in, and you can tap them.
let monthBack = 0; // 0 is this month, 1 is last month
function calendarHtml() {
  const now = toDate(today());
  const first = new Date(now.getFullYear(), now.getMonth() - monthBack, 1, 12);
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const blanks = (first.getDay() + 6) % 7; // weeks start on Monday, like the plan
  const trained = {};
  for (const w of workoutsDone()) (trained[w.date] = trained[w.date] || []).push(w.day);
  const cells = Array.from({ length: days }, (_, n) => {
    const key = dateKey(new Date(first.getFullYear(), first.getMonth(), n + 1, 12));
    return trained[key]
      ? `<button data-do="${trained[key].length > 1 ? "which-past" : "open-past"}" data-date="${key}" data-day="${trained[key][0]}" aria-label="${n + 1}, open workout">${n + 1}</button>`
      : `<span ${key === today() ? `class="now"` : ""}>${n + 1}</span>`;
  });
  return `<section class="card month"><div class="line">
      <button class="icon" data-do="month" data-by="1" aria-label="Month before">&lt;</button>
      <h2>${first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
      <button class="icon" data-do="month" data-by="-1" aria-label="Month after" ${monthBack ? "" : "disabled"}>&gt;</button></div>
    <div class="grid7">${"MTWTFSS".split("").map((d) => `<small>${d}</small>`).join("")}${"<i></i>".repeat(blanks)}${cells.join("")}</div></section>`;
}

function workoutRow(w) {
  const sets = w.items.flatMap((i) => i.sets);
  const count = sets.every((x) => x.done) ? plural(sets.length, "set") : `${sets.filter((x) => x.done).length} of ${plural(sets.length, "set")}`;
  return `<button data-do="open-past" data-date="${w.date}" data-day="${w.day}"><b>${niceDate(w.date)}</b>
    <small>${[esc(w.title || dayName(w.day) + " workout"), count, lengthOf(w)].filter(Boolean).join(" · ")}</small></button>`;
}

function workoutListHtml() {
  const all = workoutsDone().reverse(); // newest first
  return `${calendarHtml()}
    <button class="wide" data-do="add-past">Log a past workout</button>
    <div class="list">${all.slice(0, workoutsShown).map(workoutRow).join("")}
    ${all.length > workoutsShown ? `<button data-do="older">Show older (${all.length - workoutsShown} left)</button>` : ""}</div>`;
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
  const weight = { id: "weight", label: "Top weight", unit: unitOf(e.name), note: "", get: best((s) => shown(e.name, s.w)) };
  const reps = { id: "reps", label: { time: "Longest set", cardio: "Minutes" }[e.kind] || "Most reps", unit: repWord(e), note: "", get: best((s) => s.r) };
  const strength = {
    id: "strength", label: "Est. 1RM", unit: unitOf(e.name),
    note: "A rough guess at the most you could lift once, from sets of 10 reps or fewer.",
    get: best((s) => (s.w && s.r && s.r <= 10 ? Math.round(shown(e.name, s.w) * (s.r === 1 ? 1 : 1 + s.r / 30)) : null)),
  };
  if (e.kind === "weight") return sessions.some((s) => strength.get(s.sets) !== null) ? [weight, strength] : [weight];
  if (e.kind === "assist") {
    const least = (sets) => { const v = sets.map((s) => shown(e.name, s.w)).filter((x) => x !== null); return v.length ? Math.min(...v) : null; };
    return [{ ...weight, label: "Least help", note: "Lower is better: less help from the machine.", get: least }, reps];
  }
  if (e.kind === "cardio" && sessions.some((s) => s.sets.some((x) => x.d))) return [reps, { id: "distance", label: "Distance", unit: data.distance, note: "", get: best((s) => shownDistance(s.d)) }];
  return e.kind !== "cardio" && sessions.some((s) => s.sets.some((x) => x.w)) ? [reps, { ...weight, label: isLoaded(e) ? "Top weight" : "Added weight" }] : [reps];
}

let metricId = null;
let sessionsShown = 20;

function drawExercise(name) {
  const e = info(name);
  const sessions = sessionsOf(name);
  const metrics = metricsFor(e, sessions);
  const metric = metrics.find((m) => m.id === metricId) || metrics[0];
  const points = sessions.map((s) => ({ date: s.date, value: metric.get(s.sets) })).filter((p) => p.value !== null);
  const last = sessions.at(-1);
  const top = isSimple(e) ? null : bestSet(e, sessions.flatMap((s) => s.sets).filter((s) => s.r && (s.w !== null || e.kind === "body" || e.kind === "time")));
  // Without weight and with weight can't be compared, so show the most reps and the most weight.
  const long = top && !isLoaded(e) && e.kind !== "assist" ? [...sessions.flatMap((s) => s.sets)].filter((s) => s.r).sort((a, b) => b.r - a.r || (b.w ?? 0) - (a.w ?? 0))[0] : null;
  const dateOf = (set) => niceDate(sessions.find((s) => s.sets.includes(set)).date);
  const goUp = last && last.items.every((i) => progress(i) === "up");

  $("#screen").innerHTML = `<a class="back" href="#history">‹ All exercises</a>
    <header class="top"><h1>${esc(name)}</h1></header>
    ${top ? `<div class="note">${long && long.r > top.r && top.w ? `<p>${e.kind === "time" ? "Longest" : "Most reps"}: <b>${setText(e, long)}</b><br>${dateOf(long)}</p><p>Most weight: <b>${setText(e, top)}</b><br>${dateOf(top)}</p>` : `<p>Best set: <b>${setText(e, top)}</b><br>${dateOf(top)}</p>`}</div>` : ""}
    ${goUp ? `<div class="tip"><p><b>Time to go up.</b> ${harderText(name, "next time", last.sets)}</p></div>` : ""}
    ${points.length ? `<section class="chartbox">
      ${metrics.length > 1 ? `<div class="choice">${metrics.map((m) => `<button data-do="metric" data-id="${m.id}" aria-pressed="${m === metric}">${m.label}</button>`).join("")}</div>` : `<h2>${metric.label}</h2>`}
      <p class="readout" aria-live="polite"></p>
      <div id="chart"></div>
      ${metric.note ? `<p class="hint">${metric.note}</p>` : ""}
    </section>` : ""}
    <h2 class="listhead">Sessions</h2>
    <div class="list">${sessions.length ? [...sessions].reverse().slice(0, sessionsShown).map((s) => `
      <button data-do="open-past" data-date="${s.date}" data-day="${s.day}" ><b>${niceDate(s.date)}</b>
      ${s.sets.map((x) => `<span>${setText(e, x)}${leftText(x)}</span>`).join("")}</button>`).join("") + (sessions.length > sessionsShown ? `<button data-do="more-sessions">Show older (${sessions.length - sessionsShown} left)</button>` : "") : "<p>No sessions yet.</p>"}</div>`;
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
  const short = (key) => shortDate.format(toDate(key));

  let grid = "";
  for (let v = min; v <= max; v += step) {
    grid += `<rect class="grid" x="${left}" y="${y(v)}" width="${W - left - right}" height="1"/><text x="${left - 3}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  }
  // Draw the line one pixel at a time, so it matches the rest of the art.
  let line = "";
  for (let i = 1; i < points.length; i++) {
    const [x1, y1, x2, y2] = [x(i - 1), y(values[i - 1]), x(i), y(values[i])];
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let n = 0; n <= steps; n++) line += `M${Math.round(x1 + ((x2 - x1) * n) / steps)} ${Math.round(y1 + ((y2 - y1) * n) / steps)}h1v1h-1z`;
  }
  const crowded = points.length > 25;
  box.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="${esc(metric.label)} over ${plural(points.length, "session")}. The list below has every number.">
    ${grid}
    <rect class="grid cursor" y="${top}" width="1" height="${H - top - bottom}"/>
    <path class="line" d="${line}"/>
    ${crowded ? "" : points.map((p, i) => dot(x(i), y(p.value), 3, "line")).join("")}
    <rect class="line pick" width="5" height="5"/>
    <text class="end" x="${x(points.length - 1) + 4}" y="${y(values.at(-1)) + 4}">${Math.round(values.at(-1) * 10) / 10}</text>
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

function workoutsDone(from = data) {
  return Object.values(from.workouts).filter((w) => w.items.some((i) => i.sets.some((s) => s.done)))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function backupNote() {
  const done = workoutsDone();
  if (!done.length || (data.remindAfter && Date.now() < data.remindAfter)) return "";
  const since = data.lastExport ?? toDate(done[0].date).getTime();
  const days = Math.floor((Date.now() - since) / DAY_MS);
  if (days < BACKUP_EVERY_DAYS) return "";
  return `<div class="note"><p><b>Time for a backup.</b> ${data.lastExport ? `Your last one was ${plural(days, "day")} ago.` : "You haven't made one yet."}</p>
    <div class="row"><button class="main" data-do="export">Export now</button><button data-do="snooze">Later</button></div></div>`;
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
  const mine = data.custom.filter((c) => !c.hidden);
  const done = workoutsDone();
  $("#screen").innerHTML = `<header class="top"><h1>Settings</h1></header>
    ${installNote()}
    <section class="card"><h2>Split and saved workouts</h2>
      <p>${hasPlan() ? plannedDays().map((d) => esc(data.titles[d] || dayName(d))).join(", ") : "Nothing planned yet."}</p>
      <a class="button wide" href="#plan">Edit</a>
    </section>
    <section class="card"><h2>Backup</h2>
      <p>${plural(done.length, "workout")}, only on this phone. ${data.lastExport ? "Last backup: " + niceDate(dateKey(new Date(data.lastExport))) + "." : "No backup yet."}</p>
      <button class="main wide" data-do="export">Export backup</button>
      ${canSend ? `<button class="wide" data-do="send">Send to Drive or email</button>` : ""}
      <button class="wide" data-do="import">Import backup</button>
      ${goodCopies().length ? `<button class="wide" data-do="copies">Go back to an earlier copy</button>` : ""}
      <input type="file" id="file" hidden>
      <p class="hint">Export saves to Downloads. Keep a copy off your phone too, in case you lose it.</p>
    </section>
    <section class="card"><h2>Look</h2>
      <div class="choice">${Object.entries(THEMES).map(([t, look]) => `<button data-do="theme" data-id="${t}" aria-pressed="${data.theme === t}">${look.name}</button>`).join("")}</div>
    </section>
    <section class="card"><h2>Weights and distance</h2>
      <div class="choice">${Object.entries(UNITS).map(([u, name]) => `<button data-do="unit" data-u="${u}" aria-pressed="${data.unit === u}">${name}</button>`).join("")}</div>
      <p class="hint">Converts your history too. To change just one exercise, use its ••• menu.</p>
      <div class="choice">${[["mi", "Miles"], ["km", "Kilometers"]].map(([u, name]) => `<button data-do="distance" data-u="${u}" aria-pressed="${data.distance === u}">${name}</button>`).join("")}</div>
    </section>
    <section class="card"><h2>Your day</h2>
      <label class="ask" for="day-start">Starts at</label>
      <span class="pop"><select id="day-start">${Array.from({ length: 13 }, (_, h) => `<option value="${h}" ${h === data.dayStart ? "selected" : ""}>${h === 0 ? "Midnight" : h === 12 ? "Noon" : h + " AM"}</option>`).join("")}</select></span>
      <p class="hint">Train late? Workouts before this time count as the day before.</p>
    </section>
    <section class="card"><h2>Rest timer</h2>
      <div class="line"><span>New exercises</span>${bigStepper("default-rest", clock(data.rest))}</div>
      <div class="choice">${[["", "Vibrate"], ["1", "Vibrate + beep"]].map(([on, label]) => `<button data-do="beep" data-on="${on}" aria-pressed="${data.beep === Boolean(on)}">${label}</button>`).join("")}</div>
    </section>
    ${mine.length ? `<section class="card"><h2>Exercises you added</h2>
            ${mine.map((c) => `<div class="line"><span>${esc(c.name)}</span><button data-do="hide-own" data-name="${esc(c.name)}" aria-label="Remove ${esc(c.name)}">Remove</button></div>`).join("")}
    </section>` : ""}
    ${navigator.serviceWorker && navigator.serviceWorker.controller ? `<section class="card"><h2>Updates</h2>
      <button class="wide ${updateReady ? "main" : ""}" data-do="${updateReady ? "reload" : "check-update"}">${updateReady ? "Reload to update" : "Check for an update"}</button>
    </section>` : ""}
    <p class="hint">Theme and font: Aseprite Default Theme by David Capello, Ilija Melentijevic and Nicolas Desilets, and Aseprite Font by David Capello. Changed for this app. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>`;
}

const bigStepper = (id, value) => `<div class="big"><button data-do="adjust" data-id="${id}" data-by="-1" aria-label="Less">−</button><b>${value}</b><button data-do="adjust" data-id="${id}" data-by="1" aria-label="More">+</button></div>`;

// Phones only let apps send plain text files, so a sent backup ends in .txt. Import reads both.
const backupFile = () => new File([JSON.stringify(data, null, 1)], `workout-backup-${dateKey()}.txt`, { type: "text/plain" });
const canSend = Boolean(navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.txt", { type: "text/plain" })] }));
async function sendBackup() {
  catchUp();
  try {
    await navigator.share({ files: [backupFile()], title: "Workout backup" });
  } catch (error) {
    if (error.name !== "AbortError") toast("Couldn't send it. Use Export instead.");
    return;
  }
  catchUp();
  data.lastExport = Date.now();
  data.remindAfter = null;
  save();
  draw();
}

function exportBackup() {
  catchUp();
  const before = [data.lastExport, data.remindAfter];
  data.lastExport = Date.now();
  data.remindAfter = null;
  try {
    download(JSON.stringify(data, null, 1), `workout-backup-${dateKey()}.json`);
  } catch (error) {
    [data.lastExport, data.remindAfter] = before;
    toast("Backup failed. Try again.");
    return;
  }
  save();
  draw();
  toast("Saved to Downloads");
}

async function importBackup(file) {
  let incoming;
  try {
    incoming = cleanData(JSON.parse(await file.text()));
  } catch (error) {
    toast(error.message === "newer" ? "That backup is from a newer version of the app. Update the app first." : "That isn't a workout backup");
    return;
  }
  const left = skipped ? ` ${plural(skipped, "workout")} in it ${skipped === 1 ? "is" : "are"} damaged, so some of it will be missing.` : "";
  const count = workoutsDone(incoming).length;
  const mine = workoutsDone().length;
  if (!Object.keys(data.workouts).length && !hasPlan()) {
    return ask("Restore this backup?", `It has ${plural(count, "workout")}.${left}`, "Restore", () => replaceData(incoming, "Backup restored"));
  }
  showSheet(`<h2>Import backup</h2>
    <p>The backup has ${plural(count, "workout")}. This phone has ${mine}.${left}</p>
    <button class="main wide" data-do="combine">Combine both</button>
    <p class="hint">Keeps your split and settings. If both have the same workout, the newer one stays.</p>
    <button class="wide danger" data-do="yes">Replace everything</button>
    <button class="wide" data-do="close-sheet">Cancel</button>`);
  askAction = () => replaceData(incoming, "Backup restored");
  combineAction = () => replaceData(combine(data, incoming), "Backup combined");
}
let combineAction = null;

const sameName = (a, b) => (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();

// Adds the workouts, exercises and notes from a backup to what is on this phone.
function combine(mine, other) {
  const both = copy(mine);
  for (const [id, w] of Object.entries(other.workouts)) {
    if (!both.workouts[id] || w.updated > both.workouts[id].updated) both.workouts[id] = w;
  }
  for (const c of other.custom) if (!both.custom.some((m) => m.name === c.name)) both.custom.push(c);
  for (const what of ["notes", "steps", "kgSteps", "bars", "units"]) both[what] = { ...other[what], ...both[what] };
  if (!WEEK.some((day) => (both.plan[day] || []).length)) {
    const week = weekOf(other);
    for (const day of WEEK) delete both.titles[day];
    Object.assign(both.plan, week.plan);
    Object.assign(both.titles, week.titles);
    both.inOrder = week.inOrder;
  }
  // Saved workouts and splits you already have, by name, stay as they are.
  const ids = {};
  for (const id of Object.keys(other.plan).filter(isSavedId)) {
    const mineToo = Object.keys(both.plan).find((x) => isSavedId(x) && sameName(both.titles[x], other.titles[id]));
    ids[id] = mineToo || newSavedId(both);
    if (!mineToo) { both.plan[ids[id]] = other.plan[id]; if (other.titles[id]) both.titles[ids[id]] = other.titles[id]; }
  }
  for (const [id, w] of Object.entries(other.workouts)) if (w.from && both.workouts[id] === w) both.workouts[id] = { ...w, from: ids[w.from] };
  for (const x of other.splits) if (!both.splits.some((m) => sameName(m.name, x.name))) both.splits.push(x);
  return both;
}

// Swaps in other data. What was here is kept as a safety copy first.
async function replaceData(next, message) {
  catchUp();
  if (workoutsDone().length || hasPlan() || savedIds().length) await keepCopy("before", JSON.stringify(data));
  const before = data;
  data = next;
  if (!save()) { data = before; return; }
  restart();
  toast(message, () => { data = before; save(); restart(); });
}

// SAFETY COPIES. Once a day, and before an import, the app keeps a copy of everything in a
// second storage on the phone (IndexedDB). They go away if you delete the app's data, so a
// backup somewhere else still matters.
const KEEP = { day: 7, before: 3, damaged: 3 }; // how many of each kind to keep
let copies = []; // newest first: { id, when, why, count }

function copyStore(mode, work) {
  return new Promise((done, failed) => {
    const open = indexedDB.open("workout-logger-copies", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("copies", { keyPath: "id", autoIncrement: true });
    open.onerror = () => failed(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const task = db.transaction("copies", mode);
      const answer = work(task.objectStore("copies"));
      task.oncomplete = () => { db.close(); done(answer.result); };
      task.onabort = task.onerror = () => { db.close(); failed(task.error); };
    };
  });
}

async function readCopies() {
  const all = await copyStore("readonly", (store) => store.getAll());
  copies = all.map(({ id, when, why, count }) => ({ id, when, why, count })).sort((a, b) => b.when - a.when || b.id - a.id);
}

// Returns true once the copy is really stored.
async function keepCopy(why, text) {
  let count = 0;
  try { count = why === "damaged" ? 0 : workoutsDone(JSON.parse(text)).length; } catch (error) { /* only for the label */ }
  try {
    await copyStore("readwrite", (store) => store.add({ when: Date.now(), why, count, text }));
    await readCopies();
    for (const old of copies.filter((c) => c.why === why).slice(KEEP[why])) await copyStore("readwrite", (store) => store.delete(old.id));
    await readCopies();
    return true;
  } catch (error) { return false; }
}

// The first time you open the app each day, and once at the start.
async function checkCopies() {
  try { await readCopies(); } catch (error) { return; /* no second storage, for example in a private tab */ }
  if (damagedText) {
    const kept = await keepCopy("damaged", damagedText);
    damagedText = null;
    if (kept) save(); // from here on, only the healthy part is used
    toast(kept ? "Part of a workout was damaged. A copy was kept." : "Part of a workout was damaged.");
  }
  const text = localStorage.getItem(SAVE_NAME);
  const copied = copies.some((c) => c.why === "day" && dateKey(new Date(c.when)) === dateKey());
  if (!copied && text && text === lastSaved && workoutsDone().length) await keepCopy("day", text);
  if (["workout", "settings"].includes(page().name) && !$("#sheet").open && document.activeElement.tagName !== "INPUT") draw();
}

const goodCopies = () => copies.filter((c) => c.why !== "damaged");
const copyLabel = (c) => `${niceDate(dateKey(new Date(c.when)))}, ${new Date(c.when).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
function showCopies() {
  showSheet(`<h2>Earlier copies</h2>
    <p>Pick one to go back to. What you have now is kept as a copy too.</p>
    <div class="list">${goodCopies().map((c) => `<button data-do="use-copy" data-id="${c.id}"><b>${copyLabel(c)}</b><small>${plural(c.count, "workout")}${c.why === "before" ? " · before a restore" : ""}</small></button>`).join("")}</div>
    <button class="main wide" data-do="close-sheet">Close</button>`);
}

async function useCopy(id) {
  try {
    const found = await copyStore("readonly", (store) => store.get(id));
    const next = cleanData(JSON.parse(found.text));
    closeSheet();
    await putAwayUnreadable();
    await replaceData(next, "Copy restored");
  } catch (error) { toast("Couldn't open that copy"); }
}

// Saved data that could not be read at all, kept under its own name.
const unreadableNames = () => Object.keys(localStorage).filter((name) => name.startsWith(UNREADABLE));
function damagedNote() {
  if (!unreadableNames().length) return "";
  const best = goodCopies()[0];
  return `<div class="note"><p><b>Your saved workouts got damaged and couldn't be opened.</b> ${best ? "There's a safety copy you can go back to." : "If you have a backup, import it in Settings."}</p>
    ${best ? `<button class="main wide" data-do="use-copy" data-id="${best.id}">Restore ${copyLabel(best)}</button>` : ""}
    <div class="row"><button data-do="save-damaged">Save the file</button><button data-do="hide-damaged">Hide this</button></div></div>`;
}
// Moves it to the safety copies. It is only removed here once it is stored there.
async function putAwayUnreadable() {
  for (const name of unreadableNames()) if (await keepCopy("damaged", localStorage.getItem(name))) localStorage.removeItem(name);
}

function download(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function restart() {
  view = pickStart();
  current = openWorkout(view.date, view.day);
  draw();
}

// ------------------------------------------------------------- 8B MY SPLIT
// #plan shows the week. #plan/mon edits Monday.

const GRIP = `<span class="grip" aria-hidden="true"><i></i></span>`;
const planLine = (p) => {
  const e = info(p.name);
  const range = p.lo === p.hi ? p.lo : p.lo + "–" + p.hi;
  return e.kind === "cardio" ? `${range} min` : `${p.sets} × ${range}${e.kind === "time" ? " sec" : ""}`;
};

function drawPlan(day) {
  if (!WEEK.includes(day) && !(isSavedId(day) && data.plan[day])) {
    $("#screen").innerHTML = `<a class="back" href="#settings">‹ Settings</a>
      <header class="top"><h1>My split</h1></header>
      <p class="hint">Tap a day to fill it. Drag to move it.</p>
      <div class="list week" data-sort="week">${WEEK.map((d) => `<div class="sort" data-id="${d}"><a href="#plan/${d}"><b>${planFor(d).length || !data.inOrder ? esc(dayLabel(d)) : dayName(d)}</b>
        <small>${planFor(d).length ? plural(planFor(d).length, "exercise") : "No exercises"}</small></a>${GRIP}</div>`).join("")}</div>
      <section class="card"><h2>Schedule</h2>
        <div class="choice">${[[false, "Fixed days"], [true, "In order"]].map(([on, label]) => `<button data-do="schedule" data-on="${on ? 1 : ""}" aria-pressed="${data.inOrder === on}">${label}</button>`).join("")}</div>
        <p class="hint">${data.inOrder ? "The app opens the next workout in line, whatever day it is. Miss a day and nothing is skipped." : "Each workout stays on its weekday, even if you miss one."}</p>
      </section>
      ${hasPlan() ? `<button class="wide danger" data-do="clear-week">Clear the whole week</button>` : ""}
      <h2 class="listhead">Saved workouts</h2>
      ${savedIds().length ? "" : `<p class="hint">Do these on any day, whatever your split is.</p>`}
      <div class="list">${savedIds().map((id) => `<a href="#plan/${id}"><b>${esc(titleOf(id))}</b><small>${plural(planFor(id).length, "exercise")}</small></a>`).join("")}</div>
      <button class="wide" data-do="new-saved">New saved workout</button>
      ${hasPlan() || data.splits.length ? `<h2 class="listhead">Saved splits</h2>` : ""}
      ${hasPlan() && !data.splits.length ? `<p class="hint">Save this one, and you can try another and come back.</p>` : ""}
      <div class="list">${data.splits.map((x, n) => `<button data-do="split" data-n="${n}"><b>${esc(x.name)}</b><small>${plural(plannedIn(x), "day")}${isCurrentSplit(x) ? " · in use" : ""}</small></button>`).join("")}</div>
      ${hasPlan() && !data.splits.some(isCurrentSplit) ? `<button class="wide" data-do="save-split">Save this split</button>` : ""}`;
    return;
  }
  const list = planFor(day);
  const saved = isSavedId(day);
  const others = [...WEEK, ...savedIds()].filter((d) => d !== day && planFor(d).length);
  $("#screen").innerHTML = `<a class="back" href="#plan">‹ My split</a>
    <header class="top"><h1>${dayName(day)}</h1></header>
    <section class="card"><label for="day-title">${saved ? "Name" : "Name of this day"}</label>
      <input id="day-title" data-day="${day}" maxlength="30" autocomplete="off" placeholder="${list.length || saved ? "Workout" : "Rest day"}" value="${esc(data.titles[day] || "")}">
    </section>
    <div class="list" data-sort="${day}">${list.map((p, i) => `<div class="sort" data-id="${i}"><button data-do="plan-item" data-day="${day}" data-i="${i}"><b>${esc(p.name)}</b>
      <small>${groupOf(list, i).length > 1 ? "Superset · " : ""}${planLine(p)} · rest ${clock(p.rest)}</small></button>${GRIP}</div>`).join("")}</div>
    <button class="main wide" data-do="plan-add" data-day="${day}">Add exercises</button>
    ${others.length ? `<span class="pop wide"><select id="copy-day" data-day="${day}" aria-label="Copy a workout here"><option value="">Copy a workout here</option>
      ${others.map((d) => `<option value="${d}">${esc(isSavedId(d) ? titleOf(d) : dayLabel(d))}</option>`).join("")}</select></span>` : ""}
    ${saved ? `<button class="wide danger" data-do="delete-saved" data-id="${day}">Delete saved workout</button>`
      : list.length ? `<button class="wide danger" data-do="plan-clear" data-day="${day}">${data.inOrder ? "Clear this day" : "Make it a rest day"}</button>` : ""}`;
}

// Drag a row by its grip. The other rows step aside as you go.
let drag = null;
document.addEventListener("pointerdown", (event) => {
  const grip = event.target.closest(".grip");
  if (!grip) return;
  drag = { row: grip.parentElement, list: grip.closest("[data-sort]"), moved: false };
  drag.row.classList.add("dragging");
});
document.addEventListener("pointermove", (event) => {
  if (!drag) return;
  const { row, list } = drag;
  const y = event.clientY;
  if (y < 40) scrollBy(0, -4);
  if (y > innerHeight - 60) scrollBy(0, 4);
  const middle = (el) => { const box = el.getBoundingClientRect(); return box.top + box.height / 2; };
  // Move the neighbors, never the held row, so the phone keeps following your finger.
  while (row.previousElementSibling && y < middle(row.previousElementSibling)) { row.after(row.previousElementSibling); drag.moved = true; }
  while (row.nextElementSibling && y > middle(row.nextElementSibling)) { row.before(row.nextElementSibling); drag.moved = true; }
});
function endDrag(event) {
  if (!drag) return;
  const { row, list, moved } = drag;
  drag = null;
  row.classList.remove("dragging");
  if (event.type === "pointercancel") return draw();
  if (!moved || !list.isConnected) return;
  const ids = [...list.children].map((el) => el.dataset.id);
  const day = list.dataset.sort;
  if (day !== "week") return changePlan(() => { data.plan[day] = keepLinks(data.plan[day], ids.map((i) => data.plan[day][i])); }, "Order changed");
  changePlan(() => {
    const { plan, titles } = copy({ plan: data.plan, titles: data.titles });
    for (const d of WEEK) delete data.titles[d];
    ids.forEach((from, n) => { data.plan[WEEK[n]] = plan[from]; if (titles[from]) data.titles[WEEK[n]] = titles[from]; });
  }, "Days moved");
}
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);

// Makes a change to the split and saves it. With a message, it also offers Undo.
function changePlan(change, message) {
  dropUndo();
  catchUp();
  const before = copy({ plan: data.plan, titles: data.titles, inOrder: data.inOrder, splits: data.splits });
  const untouched = !changedFromPlan();
  for (const day of WEEK) data.plan[day] = planFor(day);
  change();
  save();
  refreshToday(untouched);
  draw();
  if (message) {
    toast(message, () => {
      catchUp();
      const same = !changedFromPlan();
      Object.assign(data, before);
      save();
      refreshToday(same);
      draw();
    });
  }
}

// Rebuild the open workout from the new split, unless you already started or changed it.
function refreshToday(untouched) {
  const id = current.date + "_" + current.day;
  if (view.live && current.name && untouched && data.plan[current.from] && !current.items.some((i) => i.sets.some((s) => s.done))) {
    current = openWorkout(view.date, view.day);
    current.items = planFor(current.from).map((p) => newItem(p, current.date, current.day));
    current.name = current.title = titleOf(current.from);
    view.open = {};
    save();
    return;
  }
  if (view.live && !current.name && untouched && !current.items.some((i) => i.sets.some((s) => s.done)) && data.workouts[id]) { delete data.workouts[id]; save(); }
  if (view.live && !data.workouts[id]) view = pickStart();
  current = openWorkout(view.date, view.day);
  view.open = {};
}

function showPlanItem(day, i) {
  const list = planFor(day);
  const p = list[i];
  const e = info(p.name);
  const at = `data-day="${day}" data-i="${i}"`;
  const line = (label, what, value) => `<div class="line"><span>${label}</span>${bigStepper(`${what}-${i}-${day}`, value)}</div>`;
  showSheet(`<h2>${esc(p.name)}</h2>
    ${line("Sets", "sets", p.sets)}${line("Lowest " + repWord(e), "lo", p.lo)}${line("Top " + repWord(e), "hi", p.hi)}${line("Rest", "rest", clock(p.rest))}
    <div class="row"><button data-do="plan-move" ${at} data-by="-1" ${i === 0 ? "disabled" : ""}>Move up</button>
      <button data-do="plan-move" ${at} data-by="1" ${i === list.length - 1 ? "disabled" : ""}>Move down</button></div>
    ${linkButton(list, i, "plan-link", at)}
    <button class="wide" data-do="plan-swap" ${at}>Swap exercise</button>
    <button class="wide danger" data-do="plan-remove" ${at}>Remove exercise</button>
    <button class="main wide" data-do="close-sheet">Done</button>`);
}

// ---------------------------------------------------------------- 9 POP-UPS

let toastTimer;
function toast(message, undo, label = "Undo") {
  undoAction = undo || null;
  const box = $("#toast");
  box.innerHTML = `<span>${esc(message)}</span>${undo ? `<button data-do="undo">${label}</button>` : ""}`;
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
function ask(title, text, yes, action, no = "Cancel") {
  askAction = action;
  showSheet(`<h2>${esc(title)}</h2><p>${esc(text)}</p><button class="main wide" data-do="yes">${esc(yes)}</button><button class="wide" data-do="close-sheet">${no}</button>`);
}

function showMenu(i) {
  const item = current.items[i];
  const e = info(item.name);
  const unit = repWord(e);
  showSheet(`<h2>${esc(item.name)}</h2>
    <div class="row"><button data-do="swap" data-i="${i}">Swap exercise</button><a class="button" href="#history/${encodeURIComponent(item.name)}">See history</a></div>
    <div class="row"><button data-do="move" data-i="${i}" data-by="-1" ${i === 0 ? "disabled" : ""}>Move up</button>
      <button data-do="move" data-i="${i}" data-by="1" ${i === current.items.length - 1 ? "disabled" : ""}>Move down</button></div>
    <div class="line"><span>Lowest ${unit}</span>${bigStepper("lo-" + i, item.lo)}</div>
    <div class="line"><span>Top ${unit}</span>${bigStepper("hi-" + i, item.hi)}</div>
    <div class="line"><span>Rest</span>${bigStepper("rest-" + i, clock(item.rest))}</div>
    ${isSimple(info(item.name)) ? "" : `<div class="line barline"><span>Weight in</span><div class="choice unit">${Object.keys(UNITS).map((u) => `<button data-do="unit" data-i="${i}" data-u="${u}" aria-pressed="${unitOf(item.name) === u}">${u}</button>`).join("")}</div></div>
    <p>The + button adds:</p>
    <div class="choice">${WEIGHT_STEPS[unitOf(item.name)].map((n) => `<button data-do="weight-step" data-i="${i}" data-n="${n}" aria-pressed="${stepOf(item.name) === n}">${n}</button>`).join("")}</div>`}
    ${takesPlates(e) && e.gear === "Dumbbell" ? `<div class="line barline"><label for="bar">Handle weight</label><input id="bar" data-i="${i}" inputmode="decimal" autocomplete="off" placeholder="–" value="${barOf(e) ?? ""}"></div>
    <p class="hint">Only for dumbbells you load with plates.</p>` : ""}
    ${linkButton(current.items, i, "link", `data-i="${i}"`)}
    <button class="wide" data-do="note" data-i="${i}">${data.notes[item.name] ? "Edit note" : "Add note"}</button>
    <button class="wide danger" data-do="remove" data-i="${i}">Remove exercise</button>
    <button class="main wide" data-do="close-sheet">Close</button>`);
}

// PLATE PICKER: tap the plates on one side of the bar, and it works out the total.
let loading = null; // { i, s, plates, tapped }, tapped: you changed the plates here
function openPlates(i, s) {
  loading = { i, s, plates: platesNow(i, s), tapped: false };
  drawPlates();
}
// The plates that fit the weight in this set.
function platesNow(i, s) {
  const { name, sets } = current.items[i];
  const e = info(name), w = shown(name, sets[s].w), bar = barOf(e) || 0;
  return (w && w >= bar && platesFor(e, w, bar)) || [];
}
const onSide = (plates) => (plates.length ? plates.join(" + ") + " each side" : "No plates");
function drawPlates() {
  const { i, s, plates } = loading;
  const { name, sets } = current.items[i];
  const e = info(name), unit = unitOf(name), what = e.gear === "Dumbbell" ? "handle" : "bar";
  showSheet(`<h2>${esc(name)}, set ${s + 1}</h2>
    <p>Tap the plates on one side:</p>
    <div class="platerow">${PLATES[unit].map((n) => `<button data-do="plate" data-n="${n}">${n}</button>`).join("")}</div>
    <p class="onside">${onSide(plates)}</p>
    <p class="total">Total: ${shown(name, sets[s].w) ?? "–"} ${unit}</p>
    <div class="row"><button data-do="plate-off" ${plates.length ? "" : "disabled"}>Take one off</button><button data-do="plate-clear">Just the ${what}</button></div>
    <div class="line"><label for="plate-bar">${what === "bar" ? "Bar" : "Handle"} weight</label><span class="barline"><input id="plate-bar" inputmode="decimal" autocomplete="off" placeholder="–" value="${barOf(e) ?? ""}"></span></div>
    <button class="main wide" data-do="close-sheet">Done</button>`);
}
// Puts bar + plates on both sides in the set.
function savePlates() {
  const { i, s, plates } = loading;
  const { name } = current.items[i];
  const total = (barOf(info(name)) || 0) + 2 * plates.reduce((sum, n) => sum + n, 0);
  loading.tapped = true;
  changeNumber(i, s, "w", total ? typedWeight(name, total) : null);
}

function showDayMenu() {
  const isPast = current.date !== today();
  showSheet(`<h2>${isPast ? niceDate(current.date) : dayName(current.day)}</h2>
    ${current.items.length ? `<button class="wide" data-do="workout-note">${current.note ? "Edit note" : "Add a note"}</button>` : ""}
    ${isSaved() ? `<button class="wide" data-do="change-date">Change date</button>` : ""}
    ${isPast ? "" : `<a class="button wide" href="#plan/${current.day}">Edit the plan for ${dayName(current.day)}</a>`}
    ${isPast && current.items.length ? `<button class="wide" data-do="repeat-this">Do this again today</button>` : ""}
    ${!isPast && canRepeat() ? `<button class="wide" data-do="repeat">Repeat a workout</button>` : ""}
    ${current.items.length ? `<button class="wide" data-do="save-workout">Save it to use again</button>` : ""}
    ${isSaved() ? `<button class="wide danger" data-do="delete-workout">${isPast ? "Delete this workout" : "Start today over"}</button>` : ""}
    <button class="main wide" data-do="close-sheet">Close</button>`);
}

// SAVED AND REPEATED WORKOUTS. The weights always come from your history, never from the saved workout.
const canRepeat = () => savedIds().length > 0 || workoutsDone().some((w) => w !== data.workouts[current.date + "_" + current.day]);
const plannedIn = (split) => WEEK.filter((d) => (split.plan[d] || []).length).length;
const isCurrentSplit = (x) => JSON.stringify(weekOf(x)) === JSON.stringify(weekOf(data));

// Your saved workouts, then the last different ones you did.
let pastOnes = [];
function showRepeat() {
  pastOnes = [];
  const known = savedIds().map(planFor);
  for (const w of workoutsDone().reverse()) {
    if (w.date === current.date && w.day === current.day) continue;
    if (known.some((k) => samePlan(k, w.items))) continue;
    known.push(w.items);
    pastOnes.push(w);
    if (pastOnes.length === 10) break;
  }
  const saved = savedIds().filter((id) => planFor(id).length);
  showSheet(`<h2>Repeat a workout</h2>
    <div class="list">${saved.length ? `<h3>Saved</h3>${saved.map((id) => `<button data-do="use-saved" data-id="${id}"><b>${esc(titleOf(id))}</b><small>${plural(planFor(id).length, "exercise")}</small></button>`).join("")}` : ""}
    ${pastOnes.length ? `<h3>From your history</h3>${pastOnes.map((w, n) => `<button data-do="use-past" data-n="${n}"><b>${esc(w.title || dayName(w.day))}</b><small>${niceDate(w.date)} · ${plural(w.items.length, "exercise")}</small></button>`).join("")}` : ""}</div>
    <button class="wide" data-do="close-sheet">Cancel</button>`);
}

// Puts a workout in the one on screen. If you already checked sets there, it goes below them.
function useWorkout(name, items, from) {
  closeSheet();
  const started = isStarted(current);
  delete view.focus;
  if (page().name !== "workout") location.hash = "#workout";
  changeWithUndo(started ? `Added ${name} below` : view.live ? `Today is ${name}` : `Filled in ${name}`, () => {
    const fresh = asPlan(items).map((p) => newItem(p, current.date, current.day));
    if (started) { current.items.push(...fresh); return; }
    current.items = fresh;
    current.name = name;
    if (from) current.from = from; else delete current.from;
  });
  scrollTo(0, 0);
}

// Asks for a name. If you already have one with that name, it asks before replacing it.
let nameAction = null;
function askName(title, value, action) {
  nameAction = action;
  showSheet(`<h2>${title}</h2><label class="ask" for="new-name">Name</label>
    <input id="new-name" maxlength="30" autocomplete="off" value="${esc(value)}">
    <button class="main wide" data-do="save-name">Save</button><button class="wide" data-do="close-sheet">Cancel</button>`);
}
function saveUnder(name, taken, action) {
  closeSheet();
  if (taken) ask(`Replace ${name}?`, "You already saved one with this name.", "Replace it", action); else action();
}
// Changes your saved workouts without touching the workout on screen.
function changeSaved(change, message) {
  dropUndo();
  catchUp();
  const before = copy({ plan: data.plan, titles: data.titles });
  const { date, day, name, from, title } = current;
  change();
  if (isSaved()) data.workouts[current.date + "_" + current.day] = current;
  save();
  draw();
  toast(message, () => {
    catchUp();
    Object.assign(data, before);
    // You may be looking at another workout by now, so find the right one.
    const id = date + "_" + day;
    const w = current.date === date && current.day === day ? current : data.workouts[id];
    if (w) Object.assign(w, { name, from, title });
    if (data.workouts[id]) data.workouts[id] = w;
    save();
    draw();
  });
}
function saveWorkoutAs() {
  const items = asPlan(current.items);
  const title = current.name || data.titles[current.day] || (view.live ? "" : current.title);
  askName("Save this workout", title === "Workout" ? "" : title, (name) => {
    const same = savedIds().find((id) => sameName(data.titles[id], name));
    saveUnder(name, same, () => changeSaved(() => { const id = same || newSavedId();
      data.plan[id] = items;
      data.titles[id] = name;
      // Nothing was planned for this day, so this is now what the workout is called.
      if (!planFor(current.day).length) Object.assign(current, { name, from: id, title: name });
    }, `Saved ${name}`));
  });
}
function saveSplitAs() {
  askName("Save this split", "", (name) => {
    const at = data.splits.findIndex((x) => sameName(x.name, name));
    saveUnder(name, at >= 0, () => changePlan(() => { data.splits.splice(at < 0 ? data.splits.length : at, 1, { name, ...copy(weekOf(data)) }); }, `Saved ${name}`));
  });
}
function showSplit(n) {
  const split = data.splits[n];
  const unsaved = hasPlan() && !data.splits.some(isCurrentSplit);
  showSheet(`<h2>${esc(split.name)}</h2>
    <p>${WEEK.filter((d) => (split.plan[d] || []).length).map((d) => esc(split.titles[d] || DAY_NAMES[d])).join(", ")}</p>
    ${isCurrentSplit(split) ? `<p class="hint">This is the split you use now.</p>` : `${unsaved ? `<p>The split you use now isn't saved. Switching replaces it.</p><button class="wide" data-do="save-split">Save the one I use now</button>` : ""}
    <button class="main wide" data-do="use-split" data-n="${n}">Switch to this split</button>`}
    <button class="wide danger" data-do="delete-split" data-n="${n}">Delete saved split</button>
    <button class="wide" data-do="close-sheet">Cancel</button>`);
}

function showNote(i) {
  const name = current.items[i].name;
  showSheet(`<h2>${esc(name)} note</h2>
    <textarea id="note" data-name="${esc(name)}" maxlength="500" rows="4" aria-label="Note" placeholder="Seat height, grip, what to watch for">${esc(data.notes[name] || "")}</textarea>
    <p class="hint">Saves as you type. Shows every time you do this exercise.</p>
    <button class="main wide" data-do="close-sheet">Done</button>`);
}

// A note about one whole workout. Notes about an exercise are in its own menu and come back every time.
function showWorkoutNote() {
  showSheet(`<h2>Note for this workout</h2>
    <textarea id="workout-note" maxlength="500" rows="4" aria-label="Note" placeholder="How it went, or anything to remember">${esc(current.note || "")}</textarea>
    <p class="hint">Saves as you type. Stays with this workout only.</p>
    <button class="main wide" data-do="close-sheet">Done</button>`);
}

// Pick a date for a missed workout, or move the open workout to another date.
function showDatePicker(moving) {
  const date = moving ? current.date : dayOf(Date.now() - DAY_MS);
  showSheet(`<h2>${moving ? "Change date" : "Log a past workout"}</h2>
    <label class="ask" for="past-date">Date</label>
    <input type="date" id="past-date" value="${date}" max="${today()}">
    ${moving ? "" : `<label class="ask" for="past-day">Which workout</label>
    <span class="pop"><select id="past-day">${[...WEEK, ...savedIds()].map((d) => `<option value="${d}" ${d === dayFor(date) ? "selected" : ""}>${esc(isSavedId(d) ? titleOf(d) : dayLabel(d))}</option>`).join("")}</select></span>`}
    <button class="main wide" data-do="${moving ? "move-date" : "open-new-past"}">${moving ? "Move workout" : "Continue"}</button>
    <button class="wide" data-do="close-sheet">Cancel</button>`);
}

function pickedDate() {
  const date = $("#past-date").value;
  if (date && date <= today()) return date;
  closeSheet();
  toast("Pick today or an earlier date.");
  return null;
}

// A new start for your day. A workout from earlier today may now belong to yesterday, so ask.
function setDayStart(hour) {
  catchUp();
  data.dayStart = hour;
  save();
  const early = Object.values(data.workouts).find((w) => w.date === dateKey() && w.checked && dateKey(new Date(w.checked)) === w.date
    && dayOf(w.checked) < w.date && !data.workouts[dayOf(w.checked) + "_" + w.day]);
  restart();
  if (!early) return toast("Saved");
  const to = dayOf(early.checked);
  ask("Move this workout too?", `${early.title || "Your workout"} is on ${niceDate(early.date)}. Your day starts later now, so it would be ${niceDate(to)}.`, "Move it", () => {
    showWorkout(early.date, early.day);
    moveTo(to);
    restart();
  }, "Leave it there");
}

function moveWorkout() {
  const date = pickedDate();
  closeSheet();
  if (date && date !== current.date) moveTo(date);
}

function moveTo(date) {
  catchUp();
  if (data.workouts[date + "_" + current.day]) {
    return toast(`You already have a ${dayName(current.day)} workout on ${niceDate(date)}.`);
  }
  const from = current.date;
  const moved = current;
  const move = (to) => {
    catchUp();
    delete data.workouts[moved.date + "_" + moved.day];
    current = moved;
    current.date = to;
    view = { date: to, day: current.day, open: {}, live: to === today() };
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
  closeSheet();
  catchUp();
  delete data.workouts[id];
  save();
  if (!wasPast) setTimer(null);
  if (wasPast) {
    historyTab = "workouts";
    location.hash = "#history";
  } else {
    showWorkout(gone.date, gone.day);
    draw();
    scrollTo(0, 0);
  }
  toast(wasPast ? `Deleted ${niceDate(gone.date)}` : "Started over", () => {
    catchUp();
    data.workouts[id] = gone;
    save();
    current = openWorkout(view.date, view.day);
    draw();
  });
}

function adjust(id, by) {
  if (id === "default-rest") {
    catchUp();
    data.rest = Math.min(600, Math.max(0, data.rest + by * 15));
    save();
    return drawSettings();
  }
  const [what, i, day] = id.split("-");
  if (day) {
    changePlan(() => {
      const item = data.plan[day][i];
      if (what === "sets") item.sets = Math.min(20, Math.max(1, item.sets + by));
      else adjustItem(item, what, by);
    });
    return showPlanItem(day, +i);
  }
  adjustItem(current.items[i], what, by);
  saveWorkout();
  drawWorkout();
  showMenu(+i);
}

function adjustItem(item, what, by) {
  const step = ["time", "cardio"].includes(info(item.name).kind) ? 5 : 1;
  if (what === "rest") item.rest = Math.min(600, Math.max(0, item.rest + by * 15));
  if (what === "lo") { item.lo = Math.max(1, item.lo + by * step); item.hi = Math.max(item.lo, item.hi); }
  if (what === "hi") { item.hi = Math.max(1, item.hi + by * step); item.lo = Math.min(item.lo, item.hi); }
}

const PAGE = 40; // how many results to show at a time, so the list stays quick
let picking = null; // what the open list is showing, and "choose": what to do with the pick

const optionsHtml = (names, on) => names.map((n) => `<option ${n === on ? "selected" : ""}>${esc(n)}</option>`).join("");
// "Push-ups" and "push up" should both find "Push-up".
const squash = (text) => text.toLowerCase().replace(/[^a-z0-9.]/g, "");

// What the search looks through. Worked out once per exercise, because the list is long.
const searchTexts = new Map();
const wordsIn = (text) => text.toLowerCase().split(/[^a-z0-9.']+/).filter(Boolean).map(squash);
// How common an exercise is: its place in its own group in exercises.js. Smaller groups come later.
const LESS_COMMON = ["Neck", "Forearms and carries", "Full body and power", "Stretching and mobility"];
const placeInGroup = new Map();
{ const seen = {}; for (const e of LIBRARY) placeInGroup.set(e.name, (seen[e.group] = (seen[e.group] ?? -1) + 1) + (LESS_COMMON.includes(e.group) ? 40 : 0)); }
function searchText(e) {
  if (!searchTexts.has(e.name)) {
    const words = wordsIn(e.name);
    const single = e.name.replace(/^(One|1)-arm| 1-arm/, "$& single-arm");
    const also = ALSO[e.name] || "";
    searchTexts.set(e.name, {
      also: also.split(", ").map(squash), words: wordsIn(single + " " + also), groupWords: wordsIn(e.group), gearWords: wordsIn(e.gear), place: placeInGroup.get(e.name) ?? 0,
      starts: words.map((_, i) => words.slice(0, i).join("").length), // where each word starts in "find"
      find: squash(e.name),
      findAll: [single, ...also.split(", "), e.group, e.gear].map(squash).join(" "),
    });
  }
  return searchTexts.get(e.name);
}

// For the open workout: add an exercise, or swap number "swap".
function showPicker(swap) {
  pickFrom("Add exercises", swap === null ? null : current.items[swap].name, (names) => {
    if (swap !== null) return swapExercise(swap, names[0]);
    const first = current.items.length;
    if (current.items.length) view.focus = first;
    changeWithUndo(names.length > 1 ? `Added ${names.length} exercises` : `Added ${names[0]}`, () => {
      for (const name of names) current.items.push(newItem(defaultsFor(name), current.date, current.day));
    });
    document.querySelector(`[data-card="${first}"]`).scrollIntoView({ block: "nearest" });
  });
}

// Shows the exercise list. Tick as many as you like, then tap Add.
// With oldName it is a swap: one tap picks, and similar exercises come first.
function pickFrom(title, oldName, choose) {
  const everything = allExercises();
  const all = everything.filter((e) => !e.rare);
  const old = oldName ? info(oldName) : null;
  const lastUsed = (name) => (sessionsOf(name).at(-1) || { date: "" }).date;
  const oldWords = old ? old.name.toLowerCase().split(/[ -]/) : [];
  picking = {
    choose, shown: PAGE, many: !old, ticked: [], own: {}, names: new Set(everything.map((e) => e.name.toLowerCase())), gear: "Any equipment",
    group: old && all.some((e) => e.group === old.group) ? old.group : "All muscles",
    list: everything.map((e) => ({
      ...e, used: lastUsed(e.name),
      ...searchText(e),
      alike: old ? e.name.toLowerCase().split(/[ -]/).filter((w) => oldWords.includes(w)).length : 0,
    })).filter((e) => !old || e.name !== old.name),
  };
  // Name the common equipment. Everything rare goes under "Other".
  const count = {};
  all.forEach((e) => { count[e.gear] = (count[e.gear] || 0) + 1; });
  picking.gears = Object.keys(count).filter((g) => count[g] >= 10).sort();
  if (count["Added by you"]) picking.gears = picking.gears.filter((g) => g !== "Added by you");
  showSheet(`<div class="pickhead">
      <div class="line"><h2>${old ? "Swap " + esc(old.name) : title}</h2><button data-do="close-sheet">Cancel</button></div>
      <input id="search" type="search" placeholder="Search ${all.length} exercises" aria-label="Search exercises" autocomplete="off">
      <div class="filters">
        <span class="pop"><select id="group" aria-label="Muscle group">${optionsHtml(["All muscles", ...new Set(all.map((e) => e.group))], picking.group)}</select></span>
        <span class="pop"><select id="gear" aria-label="Equipment">${optionsHtml(["Any equipment", ...picking.gears, "Other equipment"], picking.gear)}</select></span>
      </div>
    </div><div class="list" id="results"></div>
    <div class="pickfoot" hidden><button class="main wide" data-do="add-ticked"></button></div>`, true);
  $("#sheet").focus();
  drawResults();
}

// "curls" to "curl", "crunches" to "crunch".
const oneOf = (word) => (/(ch|sh|ss|x)es$/.test(word) ? word.slice(0, -2) : word.length > 2 && /[^s]s$/.test(word) ? word.slice(0, -1) : word);
// Everything one typed word can stand for: itself, without the plural "s", and gym shorthand.
const formsOf = (word) => (SHORTHAND[word] ? [word, SHORTHAND[word]] : [...new Set([word, oneOf(word), SHORTHAND[oneOf(word)]])].filter(Boolean));

// A typing mistake, like "dumbell": use the closest word the list knows. Only for words that match nothing.
let knownWords = null;
function fixTypo(word) {
  if (word.length < 5 || picking.list.some((e) => wordMatches(e, word))) return word;
  knownWords = knownWords || [...new Set(LIBRARY.filter((e) => !e.rare).flatMap((e) => searchText(e).words))].filter((w) => w.length > 3);
  const most = word.length > 7 ? 2 : 1;
  const close = knownWords.map((w) => ({ w, off: lettersOff(word, w) })).sort((a, b) => a.off - b.off)[0];
  return close && close.off <= most ? close.w : word;
}
// How many letters to add, drop or change to get from one word to the other.
function lettersOff(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, n) => n);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

// Does this exercise match one typed word?
function wordMatches(e, word) {
  return formsOf(word).some((t) => t.split(" ").every((part) => e.findAll.includes(squash(part))));
}

// A rare one that is just another name for a common one, like "Weighted pull-up", would split your
// history in two. So the common one shows instead.
const OTHER_NAMES = new Set(Object.values(ALSO).flatMap((names) => names.split(", ").map(squash)));
function findExercises(typed) {
  const words = typed.toLowerCase().split(/[\s-]+/).filter((w) => squash(w)).map(fixTypo);
  const groups = GROUPS_FOR[words.join(" ")];
  const whole = squash(words.map((w) => SHORTHAND[w] || w).join(""));
  const singular = squash(words.map((w) => formsOf(w).at(-1)).join(""));
  const found = picking.list.filter((e) => (!e.rare || (!OTHER_NAMES.has(e.find) && [whole, singular, squash(typed)].includes(e.find))) &&
    (picking.group === "All muscles" || e.group === picking.group) &&
    (picking.gear === "Any equipment" || e.gear === picking.gear || (picking.gear === "Other equipment" && !picking.gears.includes(e.gear))) &&
    (groups ? groups.includes(e.group) : words.every((w) => wordMatches(e, w))));
  // Best first: the exact name, then names or muscles that start with your words, then the rest of
  // the whole words, then bits inside other words ("lat" in "plate"). Ties: ones you've done, then common ones.
  const forms = (w) => formsOf(w).flatMap((f) => f.split(" ")).map(squash);
  const startsAny = (list, w) => forms(w).some((f) => list.some((x) => x.startsWith(f)));
  const isWord = (list, w) => forms(w).some((f) => list.some((x) => x === f || x === f + "s"));
  const score = (e) => {
    if (!words.length) return 0;
    if (groups) return 0;
    if (e.find === whole || e.find === singular) return 6;
    if (e.also.includes(whole) || e.also.includes(singular)) return 5;
    if (words.every((w) => isWord(e.groupWords, w))) return 4.8;
    if (e.find.includes(singular) && words.every((w) => isWord(e.words, w))) return 4.5;
    if (words.every((w) => isWord([...e.words, ...e.groupWords], w))) return 4;
    if (e.starts.some((at) => e.find.startsWith(singular, at)) || words.every((w) => startsAny([...e.words, ...e.groupWords], w))) return 3;
    return words.every((w) => startsAny([...e.words, ...e.groupWords, ...e.gearWords], w)) ? 2 : 1;
  };
  return found.map((e) => ({ e, s: score(e) })).sort((a, b) => b.s - a.s || b.e.alike - a.e.alike ||
    b.e.used.localeCompare(a.e.used) || (words.length ? a.e.place - b.e.place : 0)).map((x) => x.e);
}

// Muscle and equipment for one you add yourself. Starts with a good guess, and you can change both.
function ownDetails(typed) {
  const words = ` ${typed.toLowerCase().replace(/[^a-z]+/g, " ")} `;
  const inName = (g) => words.includes(` ${g.toLowerCase().replace("-", " ")} `) || Object.keys(SHORTHAND).some((k) => SHORTHAND[k] === g.toLowerCase() && words.includes(` ${k} `));
  return {
    group: picking.own.group ?? (LIBRARY_GROUPS.includes(picking.group) ? picking.group : ""),
    gear: picking.own.gear ?? ([...OWN_GEAR].sort((a, b) => b.length - a.length).find(inName) || (OWN_GEAR.includes(picking.gear) ? picking.gear : "")),
  };
}
function ownSelects(typed) {
  const own = ownDetails(typed);
  return `<span class="pop"><select id="own-group" aria-label="Muscle for your exercise">${optionsHtml(["No muscle", ...LIBRARY_GROUPS], own.group)}</select></span>
      <span class="pop"><select id="own-gear" aria-label="Equipment for your exercise">${optionsHtml(["Other gear", ...OWN_GEAR], own.gear)}</select></span>`;
}

function drawResults() {
  const typed = $("#search").value.trim();
  const found = findExercises(typed);
  const exact = picking.names.has(typed.toLowerCase());
  const filtered = picking.group !== "All muscles" || picking.gear !== "Any equipment";
  const row = (e) => {
    const on = picking.ticked.includes(e.name);
    return `<button data-do="pick" data-name="${esc(e.name)}" ${picking.many ? `role="checkbox" aria-checked="${on}"` : ""}><b>${esc(e.name)}</b><small>${e.mine && e.gear !== "Added by you" ? "Yours · " : ""}${e.gear} · ${e.group}</small></button>`;
  };
  // Before you type anything, the ones you did lately come first.
  const recent = typed || !picking.many ? [] : found.filter((e) => e.used).sort((a, b) => b.used.localeCompare(a.used)).slice(0, 8);
  const rest = recent.length ? found.filter((e) => !recent.includes(e)) : found;
  $("#results").innerHTML = (recent.length ? `<h3>Recent</h3>${recent.map(row).join("")}<h3>All exercises</h3>` : "") +
    rest.slice(0, picking.shown).map(row).join("") +
    (rest.length > picking.shown ? `<button class="more" data-do="more-results">Show more (${rest.length - picking.shown} left)</button>` : "") +
    (!found.length ? `<p class="hint">Nothing matches.</p>` : "") +
    (filtered && (typed || !found.length) ? `<button class="more" data-do="all-results">Clear filters</button>` : "") +
    (typed && !exact ? `<div class="own"><p>Not in the list? Add "${esc(typed)}" as your own:</p>
      ${ownSelects(typed)}
      <button data-do="own" data-kind="weight">Weight and reps</button><button data-do="own" data-kind="body">Bodyweight</button>
      <button data-do="own" data-kind="time">Seconds</button><button data-do="own" data-kind="cardio">Minutes</button></div>` : "");
}

function pickExercise(name) {
  if (picking.many) {
    picking.ticked = picking.ticked.includes(name) ? picking.ticked.filter((n) => n !== name) : [...picking.ticked, name];
    for (const el of document.querySelectorAll("#results [data-do=pick]")) el.setAttribute("aria-checked", picking.ticked.includes(el.dataset.name));
    $(".pickfoot").hidden = !picking.ticked.length;
    $(".pickfoot button").textContent = `Add ${plural(picking.ticked.length, "exercise")}`;
    return;
  }
  closeSheet();
  picking.choose([name]);
}

// ------------------------------------------------------- 10 TAPS AND SCREENS
// Buttons carry a data-do="something" label. This list says what each one does.

const actions = {
  day: (d) => { showWorkout(today(), d.day); drawWorkout(); },
  today: () => { restart(); if (current.date !== today()) { showWorkout(today(), dayFor(today())); draw(); } },
  focus: (d) => {
    view.focus = isOpen(+d.i) ? -1 : +d.i;
    view.open = {};
    drawWorkout();
    $(`[data-card="${d.i}"]`).scrollIntoView({ block: "nearest" });
  },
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
    const by = info(item.name).kind === "assist" ? -1 : 1;
    changeWithUndo("Weight updated", () => {
      item.bumped = true;
      for (const set of item.sets) { if (set.w !== null) set.w = typedWeight(item.name, nudge(item.name, shown(item.name, set.w), by)); set.r = item.lo; }
    });
  },
  "add-set": (d) => {
    const item = current.items[d.i];
    const from = item.sets.at(-1) || { w: null, r: item.lo };
    item.sets.push({ w: from.w, r: from.r, rir: null, done: false, ...(from.d ? { d: from.d } : {}) });
    delete view.open[d.i];
    saveWorkout();
    drawWorkout();
  },
  "del-set": (d) => changeWithUndo("Set removed", () => current.items[d.i].sets.pop()),
  menu: (d) => showMenu(+d.i),
  "day-menu": showDayMenu,
  plates: (d) => openPlates(+d.i, +d.s),
  plate: (d) => { loading.plates.push(+d.n); savePlates(); drawPlates(); },
  "plate-off": () => { loading.plates.pop(); savePlates(); drawPlates(); },
  "plate-clear": () => { loading.plates = []; savePlates(); drawPlates(); },
  move: (d) => {
    const before = [...current.items];
    const [item] = current.items.splice(+d.i, 1);
    current.items.splice(+d.i + +d.by, 0, item);
    keepLinks(before, current.items);
    view.focus = +d.i + +d.by;
    view.open = {};
    saveWorkout();
    drawWorkout();
    showMenu(+d.i + +d.by);
  },
  remove: (d) => { closeSheet(); delete view.focus; changeWithUndo("Exercise removed", () => { const before = [...current.items]; current.items.splice(+d.i, 1); keepLinks(before, current.items); }); },
  link: (d) => {
    const item = current.items[d.i];
    if (item.link) delete item.link; else item.link = true;
    view.open = {};
    saveWorkout();
    drawWorkout();
    showMenu(+d.i);
  },
  add: () => showPicker(null),
  note: (d) => showNote(+d.i),
  "weight-step": (d) => {
    catchUp();
    const { name } = current.items[d.i];
    data[unitOf(name) === "kg" ? "kgSteps" : "steps"][name] = +d.n;
    save();
    drawWorkout();
    showMenu(+d.i);
  },
  // The unit for one exercise (from its ••• menu), or for everything (from Settings).
  unit: (d) => {
    catchUp();
    if (d.i === undefined) data.unit = d.u;
    else {
      const { name } = current.items[d.i];
      if (d.u === data.unit) delete data.units[name]; else data.units[name] = d.u;
    }
    save();
    current = openWorkout(view.date, view.day);
    draw();
    if (d.i !== undefined) showMenu(+d.i);
  },
  distance: (d) => { catchUp(); data.distance = d.u; save(); draw(); },
  "history-tab": (d) => { historyTab = d.id; draw(); },
  month: (d) => { monthBack = Math.max(0, monthBack + +d.by); draw(); },
  older: () => { workoutsShown += 60; draw(); },
  "add-past": () => showDatePicker(false),
  "open-new-past": () => {
    const day = $("#past-day").value;
    const date = pickedDate();
    if (!date) return;
    closeSheet();
    if (isSavedId(day) && date === today()) {
      restart();
      useWorkout(titleOf(day), planFor(day), day);
    } else if (isSavedId(day)) {
      // Any free slot on that date will do, so it never lands on a workout you already did.
      const taken = (d) => workoutsDone().some((w) => w.date === date && w.day === d);
      const slot = [weekdayOf(date), ...WEEK].find((d) => !taken(d));
      if (!slot) return toast("That day is full of workouts.");
      showWorkout(date, slot);
      Object.assign(current, { name: titleOf(day), from: day, title: titleOf(day), items: planFor(day).map((p) => newItem(p, date, slot)) });
    } else showWorkout(date, day);
    location.hash = "#workout";
  },
  "change-date": () => showDatePicker(true),
  "move-date": moveWorkout,
  "delete-workout": deleteWorkout,
  swap: (d) => showPicker(+d.i),
  pick: (d) => pickExercise(d.name),
  "add-ticked": () => { closeSheet(); picking.choose(picking.ticked); },
  "more-results": () => { picking.shown += PAGE * 2; drawResults(); },
  "all-results": () => {
    $("#group").value = picking.group = "All muscles";
    $("#gear").value = picking.gear = "Any equipment";
    drawResults();
  },
  own: (d) => {
    const name = $("#search").value.trim().slice(0, 80);
    catchUp();
    const { group, gear } = ownDetails(name);
    data.custom = [...data.custom.filter((c) => c.name !== name), { name, kind: d.kind, ...(group ? { group } : {}), ...(gear ? { gear } : {}) }];
    searchTexts.delete(name);
    save();
    closeSheet();
    picking.choose(picking.many ? [...picking.ticked, name] : [name]);
  },
  "hide-own": (d) => {
    const hide = (hidden) => {
      catchUp();
      data.custom = data.custom.map((c) => (c.name === d.name ? { ...c, hidden: hidden || undefined } : c));
      save();
      draw();
    };
    const { name } = d;
    hide(true);
    toast(`Removed ${name}`, () => hide(false));
  },
  "keep-plan": () => {
    catchUp();
    const day = current.day;
    const before = data.plan[day];
    data.plan[day] = asPlan(current.items);
    save();
    drawWorkout();
    toast(`Saved for ${data.inOrder ? "" : "every "}${dayName(day)}`, () => { if (before) data.plan[day] = before; else delete data.plan[day]; save(); draw(); });
  },
  repeat: showRepeat,
  "use-saved": (d) => useWorkout(titleOf(d.id), planFor(d.id), d.id),
  "use-past": (d) => { const w = pastOnes[d.n]; useWorkout(w.title || dayName(w.day), w.items, sourceOf(w) === w.day ? null : w.from); },
  "repeat-this": () => { const w = current; view = pickStart(); current = openWorkout(view.date, view.day); useWorkout(w.title || dayName(w.day), w.items, sourceOf(w) === w.day ? null : w.from); },
  "save-workout": saveWorkoutAs,
  "workout-note": showWorkoutNote,
  "save-name": () => {
    const name = $("#new-name").value.trim();
    if (name) nameAction(name); else $("#new-name").focus();
  },
  "update-saved": () => { const id = current.from, items = asPlan(current.items); changeSaved(() => { data.plan[id] = items; }, `Updated ${titleOf(id)}`); },
  "new-saved": () => { catchUp(); for (const x of Object.keys(data.plan)) if (isSavedId(x) && !savedIds().includes(x)) delete data.plan[x]; const id = newSavedId(); data.plan[id] = []; save(); location.hash = "#plan/" + id; },
  "delete-saved": (d) => {
    const name = titleOf(d.id);
    location.hash = "#plan";
    changePlan(() => { delete data.plan[d.id]; delete data.titles[d.id]; }, `Deleted ${name}`);
  },
  split: (d) => showSplit(+d.n),
  "save-split": saveSplitAs,
  "use-split": (d) => {
    closeSheet();
    const { name, ...week } = copy(data.splits[d.n]);
    changePlan(() => {
      for (const day of WEEK) delete data.titles[day];
      Object.assign(data.plan, week.plan);
      Object.assign(data.titles, week.titles);
      data.inOrder = week.inOrder;
    }, `Switched to ${name}`);
  },
  "delete-split": (d) => { closeSheet(); const { name } = data.splits[d.n]; changePlan(() => { data.splits.splice(+d.n, 1); }, `Deleted ${name}`); },
  schedule: (d) => {
    catchUp();
    data.inOrder = Boolean(d.on);
    save();
    if (view.live) { view = pickStart(); current = openWorkout(view.date, view.day); }
    draw();
  },
  "clear-week": () => changePlan(() => { for (const d of WEEK) { delete data.plan[d]; delete data.titles[d]; } }, "Your week is empty"),
  "plan-add": (d) => pickFrom("Add exercises", null, (names) => changePlan(() => {
    for (const name of names) {
      const { sets, lo, hi, rest } = defaultsFor(name);
      data.plan[d.day].push({ name, sets, lo, hi, rest });
    }
  })),
  "plan-item": (d) => showPlanItem(d.day, +d.i),
  "plan-swap": (d) => pickFrom("", planFor(d.day)[d.i].name, ([name]) => changePlan(() => {
    const slot = data.plan[d.day][d.i];
    if (info(name).kind === info(slot.name).kind) slot.name = name;
    else { const { sets, lo, hi, rest } = defaultsFor(name); data.plan[d.day][d.i] = { name, sets, lo, hi, rest, ...(slot.link ? { link: true } : {}) }; }
  })),
  "plan-move": (d) => {
    const to = +d.i + +d.by;
    changePlan(() => { const list = data.plan[d.day], before = [...list]; const [item] = list.splice(+d.i, 1); list.splice(to, 0, item); keepLinks(before, list); });
    showPlanItem(d.day, to);
  },
  "plan-remove": (d) => { closeSheet(); changePlan(() => { const list = data.plan[d.day], before = [...list]; list.splice(+d.i, 1); keepLinks(before, list); }, "Exercise removed"); },
  "plan-link": (d) => {
    changePlan(() => { const item = data.plan[d.day][d.i]; if (item.link) delete item.link; else item.link = true; });
    showPlanItem(d.day, +d.i);
  },
  "plan-clear": (d) => changePlan(() => { data.plan[d.day] = []; delete data.titles[d.day]; }, `${dayName(d.day)} is cleared`),
  adjust: (d) => adjust(d.id, +d.by),
  beep: (d) => { catchUp(); data.beep = Boolean(d.on); save(); readySound(); beep(); draw(); },
  theme: (d) => { catchUp(); data.theme = d.id; save(); draw(); },
  "more-sessions": () => { sessionsShown += 60; draw(); },
  metric: (d) => { metricId = d.id; draw(); },
  // Two or more workouts on the day you tapped in the calendar.
  "which-past": (d) => showSheet(`<h2>${niceDate(d.date)}</h2><div class="list">${workoutsDone().filter((w) => w.date === d.date).map(workoutRow).join("")}</div>
    <button class="wide" data-do="close-sheet">Cancel</button>`),
  "open-past": (d) => { showWorkout(d.date, d.day); location.hash = "#workout"; },
  export: exportBackup,
  send: sendBackup,
  copies: showCopies,
  "use-copy": (d) => useCopy(+d.id),
  combine: () => { closeSheet(); combineAction(); },
  "save-damaged": () => unreadableNames().forEach((name) => download(localStorage.getItem(name), `damaged-workouts-${dateKey()}.txt`)),
  "hide-damaged": async () => { await putAwayUnreadable(); draw(); },
  import: () => $("#file").click(),
  snooze: () => { catchUp(); data.remindAfter = Date.now() + DAY_MS; save(); draw(); },
  install: async () => { const prompt = installPrompt; installPrompt = null; await prompt.prompt(); draw(); },
  hold: (d) => startHold(+d.i, +d.s),
  "hold-stop": stopHold,
  "rest-less": () => setTimer({ ...timer, end: timer.end - 15000 }),
  "rest-more": () => { const left = (timer.end - Date.now()) / 1000 + 15; setTimer({ ...timer, end: timer.end + 15000, total: Math.max(timer.total, left) }); },
  "rest-stop": () => setTimer(null),
  undo: () => { const action = undoAction; $("#toast").hidden = true; undoAction = null; if (action) action(); },
  "check-update": () => { checking = true; toast("Checking"); navigator.serviceWorker.controller.postMessage("check"); },
  reload: () => location.reload(),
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
  if (box.dataset.f) changeNumber(+box.dataset.i, +box.dataset.s, box.dataset.f, box.dataset.f === "w" ? typedWeight(current.items[box.dataset.i].name, box.value) : box.dataset.f === "d" ? typedDistance(box.value) : toNumber(box.value, 999));
  if (box.id === "search") { picking.shown = PAGE; drawResults(); }
  if (box.id === "day-title") {
    dropUndo();
    catchUp();
    if (box.value.trim()) data.titles[box.dataset.day] = box.value.trim(); else delete data.titles[box.dataset.day];
    save();
  }
  if (box.id === "bar" || box.id === "plate-bar") {
    catchUp();
    const { name } = current.items[box.id === "bar" ? box.dataset.i : loading.i];
    const weight = typedWeight(name, box.value, 300);
    if (weight === null) delete data.bars[name]; else data.bars[name] = weight;
    save();
    if (box.id === "bar") redrawCard(+box.dataset.i);
    else {
      // If you tapped the plates, a different bar changes the total. If you typed the total, that stays
      // and the plates change.
      if (loading.tapped) savePlates(); else loading.plates = platesNow(loading.i, loading.s);
      $(".onside").textContent = onSide(loading.plates);
      redrawCard(loading.i);
      $(".total").textContent = `Total: ${shown(name, current.items[loading.i].sets[loading.s].w) ?? "–"} ${unitOf(name)}`;
    }
  }
  if (box.id === "workout-note") {
    if (box.value.trim()) current.note = box.value; else delete current.note;
    saveWorkout();
  }
  if (box.id === "note") {
    catchUp();
    if (box.value.trim()) data.notes[box.dataset.name] = box.value; else delete data.notes[box.dataset.name];
    save();
  }
});
document.addEventListener("change", (event) => {
  // Choosing a date also picks that weekday's workout. You can still change it.
  if (event.target.id === "past-date" && event.target.value && $("#past-day")) $("#past-day").value = dayFor(event.target.value);
  if (event.target.id === "day-start") setDayStart(+event.target.value);
  if (event.target.id === "group") { picking.group = event.target.value; picking.shown = PAGE; drawResults(); }
  if (event.target.id === "copy-day" && event.target.value) {
    const from = event.target.value, to = event.target.dataset.day;
    changePlan(() => { data.plan[to] = copy(data.plan[from]); if (data.titles[from]) data.titles[to] = data.titles[from]; }, `Copied ${titleOf(from)}`);
  }
  if (event.target.id === "own-group") picking.own.group = LIBRARY_GROUPS.includes(event.target.value) ? event.target.value : "";
  if (event.target.id === "own-gear") picking.own.gear = OWN_GEAR.includes(event.target.value) ? event.target.value : "";
  if (event.target.id === "gear") { picking.gear = event.target.value; picking.shown = PAGE; drawResults(); }
  if (event.target.id === "file" && event.target.files[0]) { importBackup(event.target.files[0]); event.target.value = ""; }
});
// Tapping a number or the search box selects what's in it, so typing replaces it.
document.addEventListener("focusin", (event) => { if (event.target.tagName === "INPUT" && (event.target.dataset.f || ["bar", "plate-bar", "search"].includes(event.target.id))) event.target.select(); });

function page() {
  const [name, ...rest] = location.hash.slice(1).split("/");
  let exercise = "";
  try { exercise = decodeURIComponent(rest.join("/")); } catch (error) { /* bad link, show the list */ }
  return { name: ["history", "settings", "plan"].includes(name) ? name : "workout", exercise };
}

// Colors and pictures for every look are at the top of style.css.
function applyTheme() {
  document.documentElement.dataset.theme = data.theme;
  $('meta[name="theme-color"]').content = THEMES[data.theme].bar;
}

function draw() {
  applyTheme();
  const { name, exercise } = page();
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.hash === "#" + (name === "plan" ? "settings" : name)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  if (name === "workout") drawWorkout();
  else if (name === "settings") drawSettings();
  else if (name === "plan") drawPlan(exercise);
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
$("#sheet").addEventListener("close", () => { if (page().name === "workout" && $("#note, #workout-note")) drawWorkout(); });
window.addEventListener("resize", () => { if (page().name === "history") draw(); });

// Coming back to the app: if it's a new day, show the new day's workout.
let hiddenOn = today();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") { hiddenOn = today(); return; }
  lastTouch = Date.now();
  if (hiddenOn !== today()) { restart(); checkCopies(); }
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

// If the app stays open into the next day, move on to the new day.
setInterval(() => {
  if (view.live && current.date !== today() && !$("#sheet").open && pickStart().date !== current.date) restart();
}, 60000);

// sw.js says when it has downloaded a newer version of the app.
let updateReady = false;
let checking = false;
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("message", (event) => {
    const asked = checking;
    if (event.data === "updated") {
      updateReady = true;
      if (page().name === "settings") draw();
      if (!undoAction || asked) toast("A new version is ready", () => location.reload(), "Reload");
    } else if (asked && event.data === "same") toast("You have the newest version");
    else if (asked && event.data === "failed") toast("Couldn't check. Are you online?");
    checking = false;
  });
}

draw();
drawTimer();
checkCopies();
