/**
 * CyberQ Study Preparation 2026 — Concept mode sessions: memorization timer and presence accounting.
 *
 * A session is always in exactly ONE segment (active, paused, away, suspended or interrupted).
 * Changing state closes the old segment into its total, so no second can be counted twice and
 * the totals always add up to the elapsed time. All durations come from timestamps.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {};

  var STATES = ['active', 'paused', 'away', 'suspended', 'interrupted'];
  var PAGE_ID = S.uid('page'); // a different value after refresh/reopen = the old page is gone
  var MAX_EVENTS = 600;

  function log(s, type, now, detail) {
    s.events.push({ t: now, type: type, detail: detail || '' });
    if (s.events.length > MAX_EVENTS) s.events.splice(1, s.events.length - MAX_EVENTS);
  }
  function save(s) { S.upsert('concepts', s); return s; }
  function setPointer(id) { var a = S.get('active'); a.conceptId = id; S.set('active', a); }

  function get() {
    var id = S.get('active').conceptId, s = id ? S.findById('concepts', id) : null;
    return s && (s.status === 'active' || s.status === 'suspended' || s.status === 'interrupted') ? s : null;
  }

  // Time in the current segment (never negative, even if the device clock moved back).
  function openMs(s, now) { return s.segment ? Math.max(0, now - s.segment.since) : 0; }

  // Close the current segment at `now` and open `state`.
  function move(s, state, now) {
    var seg = s.segment, ms = openMs(s, now);
    s.totals[seg.state] += ms;
    if (seg.state === 'active' && s.duration) s.remainingMs = Math.max(0, s.remainingMs - ms);
    s.segment = { state: state, since: Math.max(now, seg.since) };
  }

  function currentId(s) { return s.ids[s.index]; }
  function remaining(s, now) {
    if (!s.duration) return null;
    return Math.max(0, s.remainingMs - (s.segment && s.segment.state === 'active' ? openMs(s, now) : 0));
  }

  function prune(s, exists) {
    if (s.ids.every(exists)) return true;
    var at = s.ids.slice(0, s.index).filter(exists).length, same = exists(s.ids[s.index]);
    var kept = s.ids.filter(exists);
    if (!kept.length) return false;
    s.ids = kept; s.index = Math.min(at, kept.length - 1);
    if (!same) s.remainingMs = s.duration * 1000;
    save(s);
    return true;
  }

  function show(s, index) {
    s.index = index;
    s.remainingMs = s.duration * 1000;
    var id = currentId(s);
    s.views[id] = (s.views[id] || 0) + 1;
  }

  function start(snapshot, ids, duration, now, autoNext) {
    now = now === undefined ? Date.now() : now;
    var old = get();
    if (old) close(old, old.status === 'active' ? 'suspended' : old.status, now);
    var s = {
      id: S.uid('concept'), status: 'active', owner: PAGE_ID, snapshot: snapshot, ids: ids.slice(),
      index: 0, duration: duration || 0, autoNext: autoNext !== false, remainingMs: 0, startedAt: now, endedAt: null, lastSeenAt: now,
      segment: { state: 'active', since: now }, userPaused: false, estimated: false,
      totals: { active: 0, paused: 0, away: 0, suspended: 0, interrupted: 0 },
      views: {}, completed: [], skipped: [], events: [], tz: C.timeZoneName()
    };
    show(s, 0);
    log(s, 'Session started', now);
    setPointer(s.id);
    return save(s);
  }

  function pause(s, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active' || s.segment.state !== 'active') return s;
    move(s, 'paused', now); s.userPaused = true; s.lastSeenAt = now;
    log(s, 'Manual pause', now);
    return save(s);
  }
  function resume(s, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active' || s.segment.state !== 'paused') return s;
    move(s, 'active', now); s.userPaused = false; s.lastSeenAt = now;
    log(s, 'Resume', now);
    return save(s);
  }

  // The page was hidden or lost focus. A manual pause that was running ends here and
  // the time counts as away; s.userPaused remembers it.
  function leave(s, now, why) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active' || s.segment.state === 'away') return s;
    move(s, 'away', now); s.lastSeenAt = now;
    log(s, why || 'Page hidden', now);
    return save(s);
  }
  // Returns how long the user was away. The session comes back paused, never running.
  function comeBack(s, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active' || s.segment.state !== 'away') return null;
    var ms = openMs(s, now);
    move(s, 'paused', now); s.lastSeenAt = now;
    log(s, 'Page visible', now, 'away ' + C.humanDuration(ms));
    save(s);
    return ms;
  }

  // The device slept or the tab was frozen without telling us.
  function heartbeat(s, now) {
    now = now === undefined ? Date.now() : now;
    var gap = now - s.lastSeenAt;
    if (s.status === 'active' && gap > 15000 && (s.segment.state === 'active' || s.segment.state === 'paused')) {
      var back = s.segment.state;
      move(s, 'interrupted', s.lastSeenAt); move(s, back, now); s.estimated = true;
      log(s, 'Interrupted (estimated)', now, C.humanDuration(gap));
    }
    s.lastSeenAt = now;
    return s;
  }

  // The page closed, refreshed or was discarded: everything since the last checkpoint is an estimate.
  function recover(s, now) {
    now = now === undefined ? Date.now() : now;
    if (!s || s.status !== 'active' || s.owner === PAGE_ID) return s;
    s.interruptedFrom = Math.max(s.segment.since, s.lastSeenAt);
    move(s, 'interrupted', s.interruptedFrom);
    move(s, 'suspended', now); // the gap is recorded now, so it survives even if the session is discarded
    s.status = 'interrupted'; s.estimated = true;
    log(s, 'Interrupted (estimated)', now, 'last saved ' + C.fmtTime(s.lastSeenAt));
    return save(s);
  }

  function suspend(s, reason, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active') return s;
    move(s, 'suspended', now); s.status = 'suspended'; s.lastSeenAt = now;
    log(s, 'Exit', now, reason);
    return save(s);
  }
  function reopen(s, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'suspended' && s.status !== 'interrupted') return s;
    move(s, 'active', now); s.status = 'active'; s.owner = PAGE_ID; s.lastSeenAt = now; s.userPaused = false;
    log(s, 'Session resumed', now);
    setPointer(s.id);
    return save(s);
  }

  // Ends a session for good. A session left suspended/interrupted ends where it stopped.
  function close(s, status, now) {
    now = now === undefined ? Date.now() : now;
    var parked = s.status === 'suspended' || s.status === 'interrupted';
    var end = parked ? s.segment.since : now;
    if (!parked) move(s, s.segment.state, now);
    s.status = status; s.endedAt = end; s.segment = null;
    log(s, status === 'completed' ? 'Session completed' : status === 'abandoned' ? 'Session discarded' : 'Session closed', now);
    save(s);
    if (S.get('active').conceptId === s.id) setPointer(null);
    return s;
  }

  function nameOf(id) { return C.deck && C.deck.build().concepts[id] ? C.deck.build().concepts[id].name : ''; }
  // The review period ended. This never marks a concept as mastered.
  function complete(s, id) { C.addUnique(s.completed, id); C.removeVal(s.skipped, id); }
  function expire(s) {
    var id = currentId(s);
    if (s.completed.indexOf(id) !== -1) return s;
    complete(s, id);
    return save(s);
  }
  function restart(s, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active') return s;
    move(s, s.segment.state, now);
    s.remainingMs = s.duration * 1000; s.lastSeenAt = now;
    log(s, 'Timer restarted', now, nameOf(currentId(s)));
    return save(s);
  }

  // 'next', 'timer' (time ran out) or 'prev'. Returns false when the last concept is done.
  // Leaving before the time is up counts as skipped; without a timer, Next completes the concept.
  function step(s, how, now) {
    now = now === undefined ? Date.now() : now;
    if (s.status !== 'active') return true;
    var id = currentId(s), state = s.segment.state;
    move(s, state, now);
    if (how === 'timer' || (how === 'next' && (!s.duration || s.remainingMs <= 0))) complete(s, id);
    else if (how === 'next' && s.completed.indexOf(id) === -1) C.addUnique(s.skipped, id);
    var target = s.index + (how === 'prev' ? -1 : 1);
    if (target < 0) return true;
    if (target >= s.ids.length) { close(s, 'completed', now); return false; }
    show(s, target);
    s.lastSeenAt = now;
    log(s, { next: 'Next concept', timer: 'Next concept (timer)', prev: 'Previous concept' }[how], now, nameOf(currentId(s)));
    save(s);
    return true;
  }

  function summary(s, now) {
    now = now === undefined ? Date.now() : now;
    var totals = {};
    STATES.forEach(function (k) { totals[k] = s.totals[k]; });
    if (s.status === 'active') totals[s.segment.state] += openMs(s, now);
    var views = Object.keys(s.views);
    return {
      totals: totals,
      elapsed: STATES.reduce(function (a, k) { return a + totals[k]; }, 0),
      viewed: views.length,
      completed: s.completed.length,
      revisited: views.filter(function (id) { return s.views[id] > 1; }).length,
      skipped: s.skipped.length
    };
  }

  C.concepts = {
    PAGE_ID: PAGE_ID, DURATIONS: [15, 20, 30, 45], expire: expire, restart: restart,
    get: get, prune: prune, save: save, start: start, pause: pause, resume: resume, leave: leave, comeBack: comeBack,
    heartbeat: heartbeat, recover: recover, suspend: suspend, reopen: reopen, close: close, step: step,
    currentId: currentId, remaining: remaining, summary: summary
  };
})();
