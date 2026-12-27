/* AK Ventures — free AK ID streak & XP (localStorage first, optional Supabase sync). */
(function () {
  'use strict';
  var KEY = 'ak-xp-v1';

  function istDateKey(date) {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
      }).format(date || new Date());
    } catch (e) {
      var d = date || new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }
  function shiftKey(key, days) {
    var p = key.split('-').map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + days));
    return d.toISOString().slice(0, 10);
  }
  function clean(raw) {
    raw = raw || {};
    return {
      xp: Math.max(0, parseInt(raw.xp, 10) || 0),
      streak: Math.max(0, parseInt(raw.streak, 10) || 0),
      lastCheckin: raw.lastCheckin || '',
      lastQuizDate: raw.lastQuizDate || '',
      quizPerfects: Math.max(0, parseInt(raw.quizPerfects, 10) || 0),
      quizCompletions: Math.max(0, parseInt(raw.quizCompletions, 10) || 0)
    };
  }
  function read() {
    try { return clean(JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return clean({}); }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    return state;
  }
  function badges(state) {
    return [
      { name: 'Starter', icon: '🌱', unlocked: state.xp > 0 || state.streak > 0 },
      { name: '7-Day Streak', icon: '🔥', unlocked: state.streak >= 7 },
      { name: '30-Day Legend', icon: '👑', unlocked: state.streak >= 30 },
      { name: 'Quiz Master', icon: '🏆', unlocked: state.quizPerfects > 0 }
    ];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function render(root) {
    if (!root) return;
    var state = read();
    var today = istDateKey();
    var checked = state.lastCheckin === today;
    var quizDone = state.lastQuizDate === today;
    var compact = root.getAttribute('data-ak-xp-widget') === 'compact';
    var badgeHtml = badges(state).map(function (b) {
      return '<span class="ak-xp-badge' + (b.unlocked ? ' unlocked' : '') + '" title="' +
        (b.unlocked ? 'Unlocked' : 'Locked') + '">' + b.icon + ' ' + esc(b.name) + '</span>';
    }).join('');
    root.innerHTML =
      '<div class="ak-xp-head"><div><div class="ak-xp-kicker">AK ID Rewards</div>' +
      '<h3>' + (compact ? 'Daily Streak & XP' : 'Your Streak, XP & Badges') + '</h3></div>' +
      '<div class="ak-xp-total"><strong>' + state.xp + '</strong><span>XP</span></div></div>' +
      '<div class="ak-xp-stats">' +
      '<div><span>Current streak</span><strong>🔥 Day ' + state.streak + '</strong></div>' +
      '<div><span>Today\'s check-in</span><strong>' + (checked ? 'Done ✓' : '+10 XP ready') + '</strong></div>' +
      '<div><span>Today\'s quiz</span><strong>' + (quizDone ? 'XP claimed ✓' : '+20 XP ready') + '</strong></div>' +
      '</div>' +
      '<div class="ak-xp-actions">' +
      '<button type="button" class="tool-btn ak-xp-checkin" ' + (checked ? 'disabled' : '') + '>' +
      (checked ? 'Checked In Today ✓' : 'Daily Check-In · +10 XP') + '</button>' +
      '<a class="tool-btn ghost" href="quiz.html">Play Today\'s Quiz · +20 XP</a>' +
      (compact ? '<a class="tool-btn ghost" href="dashboard.html">Open AK Dashboard</a>' : '') +
      '</div>' +
      '<div class="ak-xp-badges" aria-label="Your badges">' + badgeHtml + '</div>' +
      '<p class="ak-xp-note" role="status" aria-live="polite">' +
      (checked ? 'Come back tomorrow to keep the streak alive. A missed day resets the streak.' :
        'Check in once every IST calendar day. Finish today\'s quiz for +20 XP, with +10 bonus XP for a perfect 5/5.') +
      '</p>';
    var btn = root.querySelector('.ak-xp-checkin');
    if (btn && !checked) btn.addEventListener('click', function () {
      var result = checkIn();
      render(root);
      var note = root.querySelector('.ak-xp-note');
      if (note && result.awarded) note.textContent = 'Check-in complete: +10 XP. Your streak is now Day ' + result.state.streak + '.';
      sync();
    });
  }
  function renderAll() {
    document.querySelectorAll('[data-ak-xp-widget]').forEach(render);
  }
  function checkIn() {
    var state = read();
    var today = istDateKey();
    if (state.lastCheckin === today) return { awarded: 0, state: state };
    state.streak = state.lastCheckin === shiftKey(today, -1) ? state.streak + 1 : 1;
    state.lastCheckin = today;
    state.xp += 10;
    save(state);
    return { awarded: 10, state: state };
  }
  function awardQuiz(score, total) {
    var state = read();
    var today = istDateKey();
    if (state.lastQuizDate === today) return { awarded: 0, state: state, alreadyClaimed: true };
    var awarded = 20 + (score === total && total > 0 ? 10 : 0);
    state.xp += awarded;
    state.lastQuizDate = today;
    state.quizCompletions += 1;
    if (score === total && total > 0) state.quizPerfects += 1;
    save(state);
    renderAll();
    sync();
    return { awarded: awarded, state: state, alreadyClaimed: false };
  }
  function mergeRemote(profile) {
    if (!profile) return read();
    var state = read();
    var changed = false;
    if (typeof profile.xp === 'number' && profile.xp > state.xp) { state.xp = profile.xp; changed = true; }
    if (typeof profile.streak === 'number' && profile.streak > state.streak) { state.streak = profile.streak; changed = true; }
    if (profile.last_checkin && profile.last_checkin > state.lastCheckin) { state.lastCheckin = profile.last_checkin; changed = true; }
    if (changed) { save(state); renderAll(); }
    return state;
  }
  /* Optional sync: works after SUPABASE_SETUP.sql is run once. Until then,
     missing-column errors are ignored and localStorage remains the source. */
  async function sync() {
    try {
      if (!window.akSupabase) return false;
      var sessionRes = await window.akSupabase.auth.getSession();
      var session = sessionRes && sessionRes.data && sessionRes.data.session;
      if (!session || !session.user) return false;
      var state = read();
      var res = await window.akSupabase.from('profiles').update({
        xp: state.xp,
        streak: state.streak,
        last_checkin: state.lastCheckin || null
      }).eq('id', session.user.id);
      return !res.error;
    } catch (e) { return false; }
  }

  window.akXP = {
    istDateKey: istDateKey,
    getState: read,
    checkIn: checkIn,
    awardQuiz: awardQuiz,
    badges: function () { return badges(read()); },
    renderAll: renderAll,
    mergeRemote: mergeRemote,
    sync: sync
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAll);
  else renderAll();
})();
