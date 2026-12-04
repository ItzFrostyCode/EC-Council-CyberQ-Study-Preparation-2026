/**
 * CyberQ Study Preparation 2026 — global background music.
 *
 * ONE persistent <audio> element is created when the page loads and lives at
 * the application-shell level. Hash-route changes never recreate it, so the
 * track keeps playing across every screen (dashboard, selection, reviewer,
 * exam, results, history).
 *
 * The original file "Minecraft BG Music.m4a" in the project root is used
 * directly (read-only; it is never moved, copied over or modified).
 *
 * Browser autoplay rules are respected: playback starts only after the user
 * presses the speaker button. If the saved preference is "on", the app tries
 * to resume on load; if the browser blocks that, the button shows a clear
 * "press to resume" state instead of pretending music is playing.
 */
(function () {
  'use strict';

  var SRC = 'Minecraft%20BG%20Music.m4a';
  var listeners = [];
  var state = { status: 'off', error: null, volume: 0.35, enabled: false };
  // status: off | loading | playing | blocked | error | unsupported

  var audio = document.createElement('audio');
  audio.id = 'cq-bg-music';
  audio.loop = true;
  audio.preload = 'none';
  audio.setAttribute('aria-hidden', 'true');
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(audio); });

  var supported = !!(audio.canPlayType && (audio.canPlayType('audio/mp4; codecs="mp4a.40.2"') || audio.canPlayType('audio/mp4') || audio.canPlayType('audio/x-m4a')));

  function emit() { listeners.forEach(function (fn) { try { fn(state); } catch (e) { /* ignore */ } }); }
  function setStatus(s, err) { state.status = s; state.error = err || null; emit(); }
  function savePref() {
    if (!window.CQStore) return;
    var p = window.CQStore.get('prefs');
    p.music = { enabled: state.enabled, volume: state.volume };
    window.CQStore.set('prefs', p);
  }

  audio.addEventListener('playing', function () { setStatus('playing'); });
  audio.addEventListener('pause', function () {
    if (state.status === 'playing') setStatus(state.enabled ? 'blocked' : 'off');
  });
  audio.addEventListener('error', function () {
    var code = audio.error ? audio.error.code : 0;
    var msg = code === 4 ? 'The music file format is not supported by this browser or the file could not be found.'
      : code === 2 ? 'A network error stopped the music file from loading.'
      : code === 3 ? 'The music file could not be decoded.'
      : 'The music file could not be loaded.';
    setStatus('error', msg);
  });

  function play() {
    if (!supported) { setStatus('unsupported', 'This browser cannot play M4A (AAC) audio.'); return Promise.resolve(false); }
    if (!audio.getAttribute('src')) audio.src = SRC;
    audio.volume = state.volume;
    setStatus('loading');
    var p;
    try { p = audio.play(); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function () { setStatus('playing'); return true; })
      .catch(function (e) {
        if (e && e.name === 'NotAllowedError') setStatus('blocked', 'Your browser blocked automatic playback. Press the speaker button to start the music.');
        else if (e && e.name === 'AbortError') { /* superseded by a newer call */ }
        else if (state.status !== 'error') setStatus('error', 'Music playback failed' + (e && e.message ? ': ' + e.message : '.'));
        return false;
      });
  }

  var api = {
    get state() { return state; },
    supported: supported,
    element: audio,
    init: function () {
      var prefs = window.CQStore ? window.CQStore.get('prefs') : null;
      if (prefs && prefs.music) {
        state.enabled = !!prefs.music.enabled;
        state.volume = typeof prefs.music.volume === 'number' ? Math.min(1, Math.max(0, prefs.music.volume)) : 0.35;
      }
      audio.volume = state.volume;
      if (!supported) { setStatus('unsupported', 'This browser cannot play M4A (AAC) audio.'); return; }
      if (state.enabled) play(); else setStatus('off');
    },
    toggle: function () {
      if (state.status === 'playing' || state.status === 'loading') {
        state.enabled = false; savePref();
        audio.pause(); setStatus('off');
        return Promise.resolve(false);
      }
      state.enabled = true; savePref();
      if (state.status === 'error') { audio.removeAttribute('src'); audio.load(); }
      return play();
    },
    retry: function () {
      state.enabled = true; savePref();
      audio.removeAttribute('src'); audio.load();
      return play();
    },
    setVolume: function (v) {
      state.volume = Math.min(1, Math.max(0, v));
      audio.volume = state.volume;
      savePref(); emit();
    },
    onChange: function (fn) { listeners.push(fn); fn(state); }
  };
  window.CQMusic = api;
})();
