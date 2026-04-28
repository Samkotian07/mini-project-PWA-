/* shared.js — GameZone | College Mini Project */
"use strict";

// Navbar scroll effect
window.addEventListener("scroll", () => {
  document.getElementById("mainNav")?.classList.toggle("scrolled", scrollY > 40);
});

// AOS (Animate On Scroll) via IntersectionObserver
const _obs = new IntersectionObserver(entries =>
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
  { threshold: 0.13 }
);
document.querySelectorAll("[data-aos]").forEach(el => _obs.observe(el));

// ---- Leaderboard helpers ----
const SCORE_KEY = "gz_scores_v2";

function getScores() {
  try { return JSON.parse(localStorage.getItem(SCORE_KEY)) || []; }
  catch { return []; }
}

function saveScore(game, score) {
  const scores = getScores();
  scores.push({ game, score, player: "Player", ts: Date.now() });
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem(SCORE_KEY, JSON.stringify(scores.slice(0, 20)));
}

function clearScores() {
  localStorage.removeItem(SCORE_KEY);
  if (typeof renderLeaderboard === "function") renderLeaderboard();
}