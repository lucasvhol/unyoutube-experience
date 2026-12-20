/* main.js: entry point. */

TF.main = function main() {
  TF.applyLayout(); // document-start: apply CSS before first paint to avoid a flash of the default layout
  TF.onSettings(() => TF.applyLayout());
  TF.features.init();
  TF.liveDvr.init();
  TF.panel.init();
};

if (!TF.TEST) TF.main();
