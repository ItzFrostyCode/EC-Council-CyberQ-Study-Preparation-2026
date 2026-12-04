/**
 * CyberQ Study Preparation 2026 — bootstrap. Runs after every module has registered itself.
 */
(function () {
  'use strict';
  function start() { window.CQMusic.init(); window.CQApp.render(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
