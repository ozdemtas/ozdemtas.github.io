"use strict";
/* Gemeinsame Hilfsfunktionen für die IT-Tipps-Rechner. Alles läuft lokal im Browser. */

/* Zahl aus deutscher oder englischer Schreibweise lesen: "1,5" "1.5" "1.000" "1.000.000,25" */
function parseNum(s) {
  if (s === null || s === undefined) return NaN;
  s = String(s).trim().replace(/\s+/g, "").replace(/[’']/g, "");
  if (s === "") return NaN;
  if (s.indexOf(",") >= 0) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else {
    var dots = (s.match(/\./g) || []).length;
    if (dots > 1) s = s.replace(/\./g, "");
    else if (dots === 1 && /^-?[1-9]\d{0,2}\.\d{3}$/.test(s)) s = s.replace(".", "");
  }
  if (!/^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return NaN;
  return Number(s);
}

/* Zahl deutsch formatieren; sehr große/kleine Werte als Zehnerpotenz */
function fmt(x, frac) {
  if (!isFinite(x)) return "–";
  var a = Math.abs(x);
  if (a !== 0 && (a >= 1e18 || a < 1e-6)) {
    var e = Math.floor(Math.log10(a));
    var m = x / Math.pow(10, e);
    if (Math.abs(m) >= 9.9995) { m /= 10; e += 1; }
    return m.toLocaleString("de-DE", { maximumFractionDigits: 3 }) + " · 10<sup>" + e + "</sup>";
  }
  if (frac === undefined) frac = a >= 100 ? 2 : (a >= 1 ? 3 : 6);
  return x.toLocaleString("de-DE", { maximumFractionDigits: frac });
}

/* Sekunden lesbar: "6 min 18 s", "2 h", "1 d 3 h 5 min" */
function fmtDur(sec) {
  if (!isFinite(sec)) return "–";
  if (sec < 60) return fmt(sec, 2) + " s";
  var s = Math.round(sec);
  var parts = [];
  var d = Math.floor(s / 86400); s -= d * 86400;
  var h = Math.floor(s / 3600); s -= h * 3600;
  var m = Math.floor(s / 60); s -= m * 60;
  if (d) parts.push(d.toLocaleString("de-DE") + " d");
  if (h) parts.push(h + " h");
  if (m) parts.push(m + " min");
  if (s) parts.push(s + " s");
  return parts.join(" ");
}

function pow(base, n) { return n > 1 ? base + "<sup>" + n + "</sup>" : base; }

function $(id) { return document.getElementById(id); }

function showError(el, msg) { el.innerHTML = '<p class="err">' + msg + "</p>"; }
