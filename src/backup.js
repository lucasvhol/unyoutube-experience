/* backup.js: your own saved presets, and export/import of everything as one JSON file. */

TF.PRESETS_KEY = 'unyoutube.presets';
TF.MAX_USER_PRESETS = 30;

/** Lists that grow over time: loading a saved preset must not roll them back. */
TF.PRESET_SKIP = Object.freeze(['channelSpeeds', 'blockedChannels', 'blockedKeywords']);

/** Raw stored value -> [{ name, settings }] with unique names. Pure (unit-tested). */
TF.normalizePresets = function normalizePresets(raw) {
  const out = new Map();
  for (const p of Array.isArray(raw) ? raw : []) {
    const name = p && typeof p.name === 'string' ? p.name.trim().slice(0, 40) : '';
    if (!name || !p.settings || typeof p.settings !== 'object') continue;
    const settings = TF.normalizeSettings(p.settings);
    for (const key of TF.PRESET_SKIP) delete settings[key];
    out.set(name, { name, settings });
  }
  return [...out.values()].slice(0, TF.MAX_USER_PRESETS);
};

TF.userPresets = {
  list: () => TF.normalizePresets(TF.storage.get(TF.PRESETS_KEY)),
  write(list) { TF.storage.set(TF.normalizePresets(list), TF.PRESETS_KEY); },
  /** Save the current settings under a name, replacing a preset of the same name. */
  save(name) { this.write([...this.list().filter((p) => p.name !== name.trim()), { name, settings: TF.settings }]); },
  remove(name) { this.write(this.list().filter((p) => p.name !== name)); },
  load(name) {
    const preset = this.list().find((p) => p.name === name);
    if (preset) TF.saveSettings(preset.settings);
  },
  isActive: (p) => Object.keys(p.settings).every((k) => p.settings[k] === TF.settings[k]),
};

TF.exportData = () => JSON.stringify({ app: 'unyoutube', format: 1, settings: TF.settings, presets: TF.userPresets.list() }, null, 2);

/** Replace settings with an exported file; presets are added to yours. Returns false if the file isn't ours. */
TF.importData = function importData(text) {
  let data;
  try { data = JSON.parse(text); } catch (_) { return false; }
  if (!data || data.app !== 'unyoutube' || !data.settings || typeof data.settings !== 'object') return false;
  TF.userPresets.write([...TF.userPresets.list(), ...TF.normalizePresets(data.presets)]);
  TF.saveSettings({ ...TF.DEFAULTS, ...data.settings });
  return true;
};
