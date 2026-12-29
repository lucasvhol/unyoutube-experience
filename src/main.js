/* main.js: entry point. */

TF.main = function main() {
  // Each step is isolated: one failing module must not leave the rest of the page unconfigured.
  const steps = [
    () => TF.applyLayout(), // document-start: apply CSS before first paint to avoid a flash of the default layout
    () => TF.onSettings(() => TF.applyLayout()),
    // YouTube can drop or re-parent nodes in <head> while booting; re-apply (idempotent) after each navigation.
    () => TF.onNavigate(() => TF.applyLayout()),
    () => TF.watchStorage(),
    () => TF.features.init(),
    () => TF.liveDvr.init(),
    () => TF.playback.init(),
    () => TF.filters.init(),
    () => TF.shortcuts.init(),
    () => TF.panel.init(),
  ];
  for (const step of steps) {
    try { step(); } catch (e) { console.error('[UnYouTube]', e); }
  }
};

if (!TF.TEST) TF.main();
