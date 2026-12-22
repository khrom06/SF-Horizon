// Pure logic: solar forecast series, tariff windows and the "best time to run a load" search. No DOM, no network.
const HZ_STEP = 15 * 60e3;   // search resolution: 15 minutes

// "00:56-06:56" or {start, end} -> {from, to} in minutes since midnight. Windows may cross midnight. Invalid entries are dropped.
function hzParseWindows(list) {
  const out = [];
  for (const w of Array.isArray(list) ? list : []) {
    let a, b;
    if (typeof w === "string") { const m = w.match(/^\s*(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})\s*$/); if (!m) continue; a = +m[1] * 60 + +m[2]; b = +m[3] * 60 + +m[4]; }
    else if (w && typeof w === "object") { const p = (s) => { const m = String(s).match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : NaN; }; a = p(w.start); b = p(w.end); }
    if (Number.isFinite(a) && Number.isFinite(b) && a >= 0 && b >= 0 && a < 1440 + 1 && b < 1440 + 1 && a !== b) out.push({ from: a, to: b });
  }
  return out;
}
// "HH:MM-HH:MM" text of a window given as text or as {start, end} (seconds, as in "00:56:00", are dropped); null if it is not a window.
function hzWinText(w) {
  const t = (x) => { const m = String(x).match(/^\s*(\d{1,2}):(\d{2})(?::\d{2})?\s*$/); return m ? String(+m[1]).padStart(2, "0") + ":" + m[2] : null; };
  if (typeof w === "string") { const p = w.split("-"); const a = p.length === 2 && t(p[0]), b = a && t(p[1]); return a && b ? a + "-" + b : null; }
  if (w && typeof w === "object") { const a = t(w.start), b = a && t(w.end); return a && b ? a + "-" + b : null; }
  return null;
}
// Wall clock of the house: the parts of an instant in an IANA time zone (Home Assistant's configured zone), or in the browser's zone when
// `tz` is missing or not a valid zone. Formatters are cached per zone; results are memoised per instant (the search asks for the same ones).
const HZ_CLOCKS = new Map();
function hzClock(tz) {
  const key = typeof tz === "string" ? tz : "";
  if (HZ_CLOCKS.has(key)) return HZ_CLOCKS.get(key);
  let f = null;
  if (key) { try { f = new Intl.DateTimeFormat("en-GB", { timeZone: key, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }); } catch (e) { f = null; } }
  const memo = new Map();
  const parts = (t) => {
    let r = memo.get(t); if (r) return r;
    if (!f) { const d = new Date(t); r = { y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), m: d.getMinutes() }; }
    else { const o = {}; for (const p of f.formatToParts(t)) o[p.type] = p.value; r = { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, m: +o.minute }; }
    if (memo.size > 5000) memo.clear();
    memo.set(t, r); return r;
  };
  const c = { tz: f ? key : "", parts, minutes: (t) => { const p = parts(t); return p.h * 60 + p.m; },
    hm: (t) => { const p = parts(t); return String(p.h).padStart(2, "0") + ":" + String(p.m).padStart(2, "0"); },
    day: (t) => { const p = parts(t); return Date.UTC(p.y, p.mo - 1, p.d) / 86400e3; } };   // calendar day number: differences are day counts
  HZ_CLOCKS.set(key, c); return c;
}
function hzIsOffpeak(tMs, windows, clock = hzClock()) {
  const m = clock.minutes(tMs);
  return windows.some((w) => (w.from < w.to ? m >= w.from && m < w.to : m >= w.from || m < w.to));
}

// Power of a state in watts, whatever its unit (W, kW, MW); NaN when it is not a number.
function hzWatts(s) { const v = s ? sfNum(s.state) : NaN, u = String((s && s.attributes && s.attributes.unit_of_measurement) || "").trim(); return v * (u === "kW" ? 1000 : u === "MW" ? 1e6 : 1); }
// Home Assistant's own solar forecast (energy/solar_forecast: { config_entry: { wh_hours: { ISO time -> Wh of the period } } }) as one series per entry.
function hzFromEnergy(resp) {
  const out = [];
  for (const e of Object.values(resp && typeof resp === "object" ? resp : {})) {
    const l = Object.entries((e && e.wh_hours) || {}).map(([k, v]) => ({ t: Date.parse(k), wh: Number(v) })).filter((p) => Number.isFinite(p.t) && Number.isFinite(p.wh)).sort((a, b) => a.t - b.t);
    if (l.length > 1) out.push(l.map((p, i) => { const len = Math.min(3600e3, i + 1 < l.length ? l[i + 1].t - p.t : p.t - l[i - 1].t); return { t: p.t + len / 2, w: Math.max(0, (p.wh * 3600e3) / len) }; }));   // mean power, placed at the middle of its period
  }
  return out;
}
// Sum of several series (two roofs, two arrays): the power of each at every instant known by one of them. A series entirely contained in a longer one, with (nearly) the same values, is the
// same panels (a sensor that covers two days, listed with the one of tomorrow) and counts once; two identical roofs count twice.
function hzSum(list) {
  const maps = list.map((x) => new Map(x.map((p) => [p.t, p.w])));
  const l = list.filter((x, i) => x.length && !maps.some((m, j) => j !== i && m.size > x.length && x.some((p) => p.w > 0) && x.every((p) => Math.abs((m.get(p.t) ?? Infinity) - p.w) <= Math.max(20, p.w * 0.02))));
  if (l.length < 2) return l[0] || [];
  return [...new Set(l.flatMap((x) => x.map((p) => p.t)))].sort((a, b) => a - b).map((t) => ({ t, w: l.reduce((s, x) => s + hzPowerAt(x, t), 0) }));
}
// Reads the `watts` attribute (ISO time -> W) of the forecast entities into a sorted [{t, w}] series. `ids` is a list of groups (today, tomorrow, after): inside a
// group the sensors are added up (east and west roofs); a later group only fills the instants the earlier ones do not know.
function hzSeries(states, ids) {
  const read = (id) => {
    const map = new Map();
    const a = states[id] && states[id].attributes, src = a && (a.watts || a.wh_period_15m);
    if (!src || typeof src !== "object") return [];
    const isEnergy = !a.watts;   // wh_period_15m is Wh per 15 min -> W = Wh * 4
    for (const k of Object.keys(src)) { const t = Date.parse(k), v = parseFloat(src[k]); if (Number.isFinite(t) && Number.isFinite(v)) map.set(t, Math.max(0, isEnergy ? v * 4 : v)); }
    return [...map.entries()].sort((x, y) => x[0] - y[0]).map(([t, w]) => ({ t, w }));
  };
  const all = new Map();
  for (const g of ids.some(Array.isArray) ? ids : [ids]) for (const p of hzSum([].concat(g).map(read))) if (!all.has(p.t)) all.set(p.t, p.w);
  return [...all.entries()].sort((x, y) => x[0] - y[0]).map(([t, w]) => ({ t, w }));
}
// Finds the forecast sensors of an installation: sensors whose `watts` (or `wh_period_15m`) attribute is a time-indexed map. Returns
// { dayOffset: entity_id } where dayOffset is the local day (0 = today, 1 = tomorrow...) of the first timestamp. Used by the card picker stub.
function hzFindForecasts(states, now = Date.now(), clock = hzClock()) {
  const byDay = {}, day0 = clock.day(now);
  for (const id of Object.keys(states || {}).sort()) {
    const a = id.startsWith("sensor.") && states[id] && states[id].attributes, src = a && (a.watts || a.wh_period_15m);
    if (!src || typeof src !== "object" || Array.isArray(src)) continue;
    const k = Object.keys(src).find((x) => /^\d{4}-\d\d-\d\dT/.test(x) && Number.isFinite(Date.parse(x)));
    if (!k) continue;
    const off = clock.day(Date.parse(k)) - day0;
    if (!(off in byDay)) byDay[off] = id;
  }
  return byDay;
}
// Linear interpolation; 0 outside the data (no forecast = no solar assumed). Data gaps longer than 3 h count as 0 too.
function hzPowerAt(series, t) {
  if (!series.length || t < series[0].t || t > series[series.length - 1].t) return 0;
  let lo = 0, hi = series.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (series[mid].t <= t) lo = mid; else hi = mid; }
  const a = series[lo], b = series[hi];
  if (b.t === a.t || b.t - a.t > 3 * 3600e3) return t === a.t ? a.w : 0;
  return a.w + ((b.w - a.w) * (t - a.t)) / (b.t - a.t);
}

// Best start for a load of `loadW` watts running `hours` hours, within [now, now + horizon]. For each 15-minute sample of the run:
// solar available = max(0, forecast - baseline); covered share = min(load, available) / load. The cheapest run wins (what is taken from the grid,
// at the price of the hour; solar is free), then the one with the most solar, then the earliest. Without prices, off-peak hours count half a peak hour: this only
// ranks the runs, `cost` is then null. Returns null when the run does not fit in the horizon.
function hzBestSlot(series, { now, horizonH = 24, loadW, hours, baselineW = 0, windows = [], peakPrice = null, offpeakPrice = null, clock = hzClock() }) {
  if (!(loadW > 0) || !(hours > 0)) return null;
  const n = Math.max(1, Math.round((hours * 3600e3) / HZ_STEP));
  const first = Math.ceil(now / HZ_STEP) * HZ_STEP, end = now + horizonH * 3600e3;
  const peak = Number.isFinite(peakPrice) ? peakPrice : null, off = Number.isFinite(offpeakPrice) ? offpeakPrice : null, known = windows.length ? peak !== null && off !== null : peak !== null;
  const P = known ? peak : 2, O = known && windows.length ? off : 1;
  let best = null;
  const evalSlot = (s) => {
    let cov = 0, cost = 0, kwh = 0;
    for (let i = 0; i < n; i++) {
      const t = s + i * HZ_STEP, avail = Math.max(0, hzPowerAt(series, t + HZ_STEP / 2) - baselineW), c = Math.min(loadW, avail) / loadW;
      cov += c;
      const gridKwh = (loadW * (1 - c) * (HZ_STEP / 3600e3)) / 1000; kwh += gridKwh;
      cost += gridKwh * (hzIsOffpeak(t, windows, clock) ? O : P);
    }
    return { start: s, end: s + n * HZ_STEP, coverage: cov / n, cost, gridKwh: kwh };
  };
  for (let s = first; s + n * HZ_STEP <= end; s += HZ_STEP) {
    const r = evalSlot(s);
    if (!best || r.cost < best.cost - 1e-6 || (Math.abs(r.cost - best.cost) <= 1e-6 && r.coverage > best.coverage + 1e-6)) best = r;
  }
  return best ? { ...best, cost: known ? best.cost : null } : null;
}
