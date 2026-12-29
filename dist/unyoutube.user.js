// ==UserScript==
// @name         UnYouTube Experience
// @namespace    https://github.com/lucasvhol/unyoutube-experience
// @version      0.8.0
// @description  Customizable YouTube layout on top of the native player, with full livestream rewind (DVR) controls.
// @author       lucasvhol
// @license      MIT
// @homepageURL  https://github.com/lucasvhol/unyoutube-experience
// @supportURL   https://github.com/lucasvhol/unyoutube-experience/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/dist/unyoutube.user.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/unyoutube-experience/main/dist/unyoutube.user.js
// @icon         data:image/png;base64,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
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

(function () {
'use strict';
const TF = { ICON_URL: "data:image/png;base64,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" };

/* core.js: settings store, DOM helpers, navigation hooks. */

TF.DEFAULTS = Object.freeze({
  // Hide: feeds and search
  hideHomeFeed: false,
  hideShorts: false,
  hideMixes: false,
  hideSearchRecs: false,
  // Hide: watch page
  hideRelated: false,
  hideSidebar: false, // whole right column: related, playlist, chat
  hideComments: false,
  hideLiveChat: false,
  hidePlaylist: false,
  hideEndCards: true,
  hideVideoInfo: false, // everything below the player: title, channel, buttons, description
  hideChannelRow: false,
  hideActions: false,
  hideDescription: false,
  hideMerch: false,
  hideFundraiser: false,
  hideFullscreenGrid: false, // "More videos" grid under the player in fullscreen
  disableAmbientMode: true,
  // Hide: top bar and sidebar
  hideTopBar: false,
  hideNotifications: false,
  hideSubscriptions: false,
  hideExplore: false,
  hideMoreFromYouTube: false,
  // Look
  squareCorners: false, // thumbnails, buttons, chips
  squarePlayer: false,
  squareAvatars: false,
  siteFont: 'default', // TF.ENUMS.siteFont
  uiScale: 100, // percent, 80-130
  hideDoodles: false,
  topbarShadow: false,
  wideSearch: false,
  accentColor: '', // '' = YouTube red
  classicSpinner: false,
  reduceAnimations: false,
  // Top bar
  compactMasthead: false,
  logoTarget: 'home', // TF.ENUMS.logoTarget
  homeRedirect: 'off', // TF.ENUMS.homeRedirect
  createButton: 'default', // TF.ENUMS.createButton
  hideCastButton: false,
  hideVoiceSearch: false,
  // Sidebar
  hideMiniGuide: false,
  expandSubscriptions: false,
  // Feeds
  videosPerRow: 0, // 0 = YouTube default
  // Watch page
  loopByDefault: false,
  shortsToWatch: false,
  preventIdle: false,
  theaterByDefault: false,
  disableAutoplay: false,
  relatedSize: 'default', // TF.ENUMS.relatedSize
  classicSubscribe: false,
  // Playback
  defaultSpeed: 'default', // TF.ENUMS.defaultSpeed
  channelSpeedMemory: false,
  channelSpeeds: '', // one "channelId = speed # name" per line, see TF.parseChannelSpeeds
  speedButtons: false,
  defaultQuality: 'default', // TF.ENUMS.defaultQuality
  // Filters
  watchedVideos: 'off', // TF.ENUMS.watchedVideos
  watchedThreshold: 90, // percent watched
  hideSubsLive: false,
  hideSubsUpcoming: false,
  hideSubsPast: false,
  blockedChannels: '', // one per line: @handle, channel URL or exact name
  blockedKeywords: '', // one per line: text or /regex/
  // Shortcuts: KeyboardEvent.code with modifiers, '' = off
  shortcutMenu: 'Alt+KeyU',
  shortcutRewind: 'Alt+ArrowLeft',
  shortcutForward: 'Alt+ArrowRight',
  shortcutGoLive: 'Alt+End',
  shortcutSlower: '',
  shortcutFaster: '',
  shortcutSpeedReset: '',
  // Live DVR
  liveDvr: true,
  liveSkipSeconds: 10,
  liveLongSkipSeconds: 60,
  liveEdgeMarginSeconds: 3,
  // Settings menu
  menuLanguage: 'auto', // TF.ENUMS.menuLanguage; auto follows YouTube's language
  panelTheme: 'auto', // TF.ENUMS.panelTheme; auto follows YouTube's dark mode
  mastheadButton: true, // gear button in YouTube's top bar
});

/** Allowed values for string settings (first entry is not necessarily the default). */
TF.ENUMS = Object.freeze({
  siteFont: ['default', 'roboto', 'arial'],
  logoTarget: ['home', 'subscriptions', 'history', 'watchLater'],
  homeRedirect: ['off', 'subscriptions'],
  createButton: ['default', 'icon', 'hidden'],
  relatedSize: ['default', 'small', 'large'],
  panelTheme: ['auto', 'light', 'dark'],
  menuLanguage: ['auto', 'en', 'pt'],
  watchedVideos: ['off', 'dim', 'hide'],
  defaultSpeed: ['default', '0.5', '0.75', '1', '1.25', '1.5', '1.75', '2', '2.5', '3'],
  defaultQuality: ['default', 'highres', 'hd2160', 'hd1440', 'hd1080', 'hd720', 'large', 'medium', 'small', 'tiny'],
});

/** Numeric ranges [min, max]; out-of-range values are clamped. */
TF.RANGES = Object.freeze({
  uiScale: [80, 130],
  videosPerRow: [0, 8],
  watchedThreshold: [10, 100],
  liveSkipSeconds: [1, 600],
  liveLongSkipSeconds: [1, 3600],
  liveEdgeMarginSeconds: [0, 30],
});

/** Free-text settings are capped so a bad import can't fill the userscript storage. */
TF.MAX_TEXT = 50000;

/** "Alt+Shift+KeyU": optional modifiers in this order, then a KeyboardEvent.code. */
TF.SHORTCUT_RE = /^(Ctrl\+)?(Alt\+)?(Shift\+)?(Meta\+)?[A-Z][A-Za-z0-9]*$/;

TF.STORAGE_KEY = 'unyoutube.settings';

/** Coerce a raw stored object into a valid settings object (unknown keys dropped, bad types reset). */
TF.normalizeSettings = function normalizeSettings(raw) {
  const out = {};
  const src = raw && typeof raw === 'object' ? raw : {};
  for (const [key, def] of Object.entries(TF.DEFAULTS)) {
    const val = src[key];
    if (typeof def === 'boolean') {
      out[key] = typeof val === 'boolean' ? val : def;
    } else if (typeof def === 'number') {
      const n = Number(val);
      const [min, max] = TF.RANGES[key] || [0, Infinity];
      out[key] = val !== null && val !== '' && Number.isFinite(n) && n >= 0 ? Math.min(max, Math.max(min, Math.round(n))) : def;
    } else if (key === 'accentColor') {
      out[key] = typeof val === 'string' && /^#[0-9a-f]{6}$/i.test(val) ? val.toLowerCase() : def;
    } else if (TF.ENUMS[key]) {
      out[key] = TF.ENUMS[key].includes(val) ? val : def;
    } else if (key.startsWith('shortcut')) {
      out[key] = val === '' || (typeof val === 'string' && TF.SHORTCUT_RE.test(val)) ? val : def;
    } else {
      out[key] = typeof val === 'string' ? val.slice(0, TF.MAX_TEXT) : def;
    }
  }
  return out;
};

TF.storage = {
  get(key = TF.STORAGE_KEY) {
    try {
      if (typeof GM_getValue === 'function') return GM_getValue(key, null);
    } catch (_) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
  },
  set(value, key = TF.STORAGE_KEY) {
    try {
      if (typeof GM_setValue === 'function') return GM_setValue(key, value);
    } catch (_) { /* fall through */ }
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* quota/private mode */ }
  },
};

TF.settings = TF.normalizeSettings(TF.storage.get());
TF.listeners = new Set();

/** Listeners get (settings, changed), where changed(...keys) tells whether any of those keys has a new value. */
TF.emitSettings = function emitSettings(prev) {
  const changed = (...keys) => keys.some((k) => prev[k] !== TF.settings[k]);
  for (const fn of TF.listeners) {
    try { fn(TF.settings, changed); } catch (e) { console.error('[UnYouTube]', e); }
  }
};

TF.saveSettings = function saveSettings(patch) {
  const prev = TF.settings;
  TF.settings = TF.normalizeSettings({ ...prev, ...patch });
  TF.storage.set(TF.settings);
  TF.emitSettings(prev);
};

TF.onSettings = (fn) => TF.listeners.add(fn);

/**
 * Re-read settings from storage and notify listeners if they changed. Each tab reads storage once at load,
 * so without this a tab left open (or restored from the back/forward cache) keeps stale settings, and
 * saving from it would overwrite what another tab saved. Returns true when something changed.
 */
TF.reloadSettings = function reloadSettings(raw = TF.storage.get()) {
  const next = TF.normalizeSettings(raw);
  if (JSON.stringify(next) === JSON.stringify(TF.settings)) return false;
  const prev = TF.settings;
  TF.settings = next;
  TF.emitSettings(prev);
  return true;
};

/** Keep TF.settings in sync with changes made in other tabs. */
TF.watchStorage = function watchStorage() {
  try {
    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener(TF.STORAGE_KEY, (_key, _old, value, remote) => { if (remote) TF.reloadSettings(value); });
    }
  } catch (_) { /* manager without change listeners; the events below still cover it */ }
  window.addEventListener('storage', (e) => { if (e.key === TF.STORAGE_KEY) TF.reloadSettings(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) TF.reloadSettings(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') TF.reloadSettings(); });
};

/**
 * Element builder. YouTube enforces Trusted Types, so never assign innerHTML;
 * build nodes with createElement/textContent only.
 */
TF.el = function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (k in node && typeof v !== 'string') node[k] = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : String(c));
  }
  return node;
};

/** Run fn on every YouTube SPA navigation and once on load. */
TF.onNavigate = function onNavigate(fn) {
  const run = () => { try { fn(location); } catch (e) { console.error('[UnYouTube]', e); } };
  window.addEventListener('yt-navigate-finish', run);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
};

/**
 * Create or update a <style id=...> element. Works before <head> exists (document-start).
 * At document-start some managers/browsers run us before <html> exists; the element is then attached
 * as soon as the root appears, instead of throwing and leaving the page unstyled until a reload.
 */
TF.injectStyle = function injectStyle(id, css) {
  let style = document.getElementById(id) || TF.pendingStyles.get(id);
  if (!style) style = TF.el('style', { id });
  // Rewriting identical CSS would still make the browser re-parse it and restyle the whole page.
  if (style.textContent !== css) style.textContent = css;
  if (!style.isConnected) TF.attachStyle(style);
  return style;
};

TF.pendingStyles = new Map();

TF.attachStyle = function attachStyle(style) {
  const parent = document.head || document.documentElement;
  if (parent) {
    TF.pendingStyles.delete(style.id);
    parent.append(style);
    return;
  }
  if (TF.pendingStyles.has(style.id)) return;
  TF.pendingStyles.set(style.id, style);
  const obs = new MutationObserver(() => {
    if (!document.documentElement) return;
    obs.disconnect();
    for (const s of TF.pendingStyles.values()) TF.attachStyle(s);
  });
  obs.observe(document, { childList: true });
};

/* i18n.js: menu translations. The English text is the key, so a missing entry simply shows in English. */

TF.PT = Object.freeze({
  // Chrome of the menu
  'All settings': 'Todas as configurações', 'Search settings': 'Buscar configurações', Back: 'Voltar', Close: 'Fechar',
  Categories: 'Categorias', Reset: 'Redefinir', 'No settings match': 'Nenhuma configuração corresponde a', Behavior: 'Comportamento',
  Off: 'Desligado', Default: 'Padrão', Auto: 'Auto', Delete: 'Excluir', 'UnYouTube settings': 'Configurações do UnYouTube',
  // Sections and headings
  Presets: 'Predefinições', Hide: 'Ocultar', Look: 'Aparência', 'Top bar': 'Barra superior', Sidebar: 'Barra lateral',
  'Watch page': 'Página do vídeo', Playback: 'Reprodução', Filters: 'Filtros', Livestreams: 'Transmissões ao vivo',
  Shortcuts: 'Atalhos', Menu: 'Menu', Backup: 'Backup', 'Subscriptions feed': 'Feed de inscrições', 'Blocked videos': 'Vídeos bloqueados',
  // Hide
  'Hide in feeds and search': 'Ocultar nos feeds e na busca', 'Hide on watch page': 'Ocultar na página do vídeo',
  'Hide in top bar and sidebar': 'Ocultar na barra superior e na lateral',
  '1 hidden': '1 oculto', '{n} hidden': '{n} ocultos', 'Already hidden by': 'Já oculto por',
  'Home feed': 'Feed da página inicial', 'Home shows an empty page instead of recommendations': 'A página inicial fica vazia, sem recomendações',
  Shorts: 'Shorts', 'Shelves, sidebar entry and search results': 'Prateleiras, item da barra lateral e resultados de busca',
  Mixes: 'Mixes', 'Auto-generated "Mix" playlists in feeds and related': 'Playlists "Mix" automáticas nos feeds e relacionados',
  'Recommendations in search results': 'Recomendações nos resultados de busca',
  '"People also watched", "For you" and similar rows': '"As pessoas também assistiram", "Para você" e semelhantes',
  'Related videos': 'Vídeos relacionados', 'Whole right sidebar': 'Toda a coluna direita',
  'Related videos, playlist and chat': 'Vídeos relacionados, playlist e chat', Comments: 'Comentários', 'Live chat': 'Chat ao vivo',
  'Playlist panel': 'Painel da playlist', 'End screen and info cards': 'Tela final e cards',
  'Everything below the player': 'Tudo abaixo do player', 'Title, channel, buttons and description': 'Título, canal, botões e descrição',
  'Channel and Subscribe row': 'Canal e botão Inscrever-se', 'Like, Share and Save buttons': 'Botões Gostei, Compartilhar e Salvar',
  Description: 'Descrição', 'Merch, tickets and offers': 'Produtos, ingressos e ofertas', Fundraisers: 'Arrecadações',
  'More videos in fullscreen': 'Mais vídeos em tela cheia', 'The grid that slides up from the bottom': 'A grade que sobe na parte de baixo',
  'Ambient mode glow': 'Brilho do modo ambiente', 'Whole top bar': 'Toda a barra superior',
  'The keyboard shortcut still opens this menu': 'O atalho de teclado ainda abre este menu', 'Notification bell': 'Sino de notificações',
  Subscriptions: 'Inscrições', 'Sidebar entries and the Subscriptions feed': 'Itens da barra lateral e o feed de inscrições',
  'Explore / Trending': 'Explorar / Em alta', '"More from YouTube"': '"Mais do YouTube"', 'Logo Doodles': 'Doodles no logotipo',
  'Always show the normal logo': 'Sempre mostrar o logotipo normal',
  // Look
  'Square thumbnails, buttons and chips': 'Miniaturas, botões e chips quadrados', 'Square player corners': 'Cantos do player quadrados',
  'Square avatars': 'Avatares quadrados', Font: 'Fonte', 'UI scale': 'Escala da interface', 'Videos per row': 'Vídeos por linha',
  'Home, Subscriptions and channel pages': 'Página inicial, inscrições e canais', 'Progress bar color': 'Cor da barra de progresso',
  'Classic loading spinner': 'Ícone de carregamento clássico', 'Reduce animations': 'Reduzir animações',
  'Menus and pages switch instantly; the player is untouched': 'Menus e páginas mudam na hora; o player não é afetado',
  // Top bar and sidebar
  'Compact height': 'Altura compacta', 'Shadow under the bar': 'Sombra abaixo da barra', 'Wider search box': 'Caixa de busca mais larga',
  'Logo opens': 'O logotipo abre', Home: 'Início', History: 'Histórico', 'Watch later': 'Assistir mais tarde',
  'Opening Home goes to': 'Abrir o Início leva a', 'Create button': 'Botão Criar', Icon: 'Ícone', Hidden: 'Oculto',
  'Hide voice search': 'Ocultar busca por voz', 'Hide the collapsed icon sidebar': 'Ocultar a barra lateral de ícones',
  'Auto-expand subscriptions': 'Expandir inscrições automaticamente',
  // Watch page
  'Theater mode by default': 'Modo teatro por padrão', 'Turn off autoplay': 'Desligar reprodução automática',
  'Switches off "Autoplay next video"': 'Desliga a reprodução automática do próximo vídeo', 'Loop videos by default': 'Repetir vídeos por padrão',
  'Not applied to live streams': 'Não se aplica a transmissões ao vivo', 'Open Shorts in the normal player': 'Abrir Shorts no player normal',
  'Skip "Continue watching?" pauses': 'Pular as pausas "Continuar assistindo?"', 'Related thumbnails': 'Miniaturas dos relacionados',
  Small: 'Pequeno', Large: 'Grande', 'Classic red Subscribe button': 'Botão Inscrever-se vermelho clássico', 'Hide Cast button': 'Ocultar botão Transmitir',
  // Playback
  'Default speed': 'Velocidade padrão', 'YouTube default': 'Padrão do YouTube', 'Preferred quality': 'Qualidade preferida',
  'Or the best one below it': 'Ou a melhor abaixo dela', 'Speed buttons in the player': 'Botões de velocidade no player',
  'Remember speed per channel': 'Lembrar a velocidade por canal',
  'Saves the speed you pick and reuses it on that channel': 'Salva a velocidade escolhida e a reutiliza nesse canal',
  'Channel speeds': 'Velocidades por canal', 'Filled in automatically. Delete a line to forget it.': 'Preenchido automaticamente. Apague uma linha para esquecê-la.',
  Slower: 'Mais devagar', Faster: 'Mais rápido', 'Reset speed': 'Restaurar velocidade',
  // Filters
  'Watched videos': 'Vídeos assistidos', 'Not applied to search, history or playlists': 'Não se aplica à busca, ao histórico ou a playlists',
  Show: 'Mostrar', Dim: 'Escurecer', 'Counts as watched from': 'Conta como assistido a partir de', 'Hide live streams': 'Ocultar transmissões ao vivo',
  'Hide upcoming videos': 'Ocultar vídeos agendados', 'Hide past streams': 'Ocultar transmissões encerradas', Channels: 'Canais',
  'One per line: @handle, channel link or exact name': 'Um por linha: @usuário, link do canal ou nome exato', 'Words in the title': 'Palavras no título',
  'One per line, or a /regular expression/': 'Uma por linha, ou uma /expressão regular/',
  // Livestreams
  'Rewind controls': 'Controles de retrocesso', 'Skip and jump-to-live buttons in the player (DVR)': 'Botões para pular e voltar ao vivo no player (DVR)',
  'Short skip': 'Salto curto', 'Long skip': 'Salto longo', 'Snap to live within': 'Voltar ao vivo a menos de', Rewind: 'Retroceder', Forward: 'Avançar',
  'Jump to live': 'Ir para o vivo', 'Rewind is disabled for this stream by the streamer': 'O criador desativou o retrocesso nesta transmissão',
  // Shortcuts and menu
  'Open this menu': 'Abrir este menu', 'Live: long skip back': 'Ao vivo: salto longo para trás', 'Live: long skip forward': 'Ao vivo: salto longo para a frente',
  'Live: jump to live': 'Ao vivo: ir para o vivo', 'Press keys...': 'Pressione as teclas...',
  'Click, then press the keys. Backspace turns it off.': 'Clique e pressione as teclas. Backspace desliga o atalho.',
  'Menu language': 'Idioma do menu', 'Menu theme': 'Tema do menu', Light: 'Claro', Dark: 'Escuro', 'Gear button in the top bar': 'Botão de engrenagem na barra superior',
  'The keyboard shortcut always opens this menu': 'O atalho de teclado sempre abre este menu',
  // Presets and backup
  'One click sets the look. What you hide, redirects, watch-page defaults and live settings stay as they are.':
    'Um clique define a aparência. O que você oculta, redirecionamentos, padrões de vídeo e ajustes ao vivo não mudam.',
  'Modern clean': 'Moderno limpo', 'Today\'s YouTube, minus the clutter.': 'O YouTube de hoje, sem a bagunça.',
  '2017 Material-ish': 'Estilo Material 2017', 'Flat, square, Roboto, red Subscribe.': 'Plano, quadrado, Roboto, Inscrever-se vermelho.',
  '2013 Classic-ish': 'Estilo clássico 2013', 'Arial, compact bar, small thumbnails.': 'Arial, barra compacta, miniaturas pequenas.',
  'My presets': 'Minhas predefinições', 'Saves every setting except your blocked lists and channel speeds.': 'Salva todas as configurações, menos as listas de bloqueio e as velocidades por canal.',
  'Preset name': 'Nome da predefinição', 'Save current settings': 'Salvar configurações atuais', 'Reset everything': 'Redefinir tudo',
  'Export and import your settings': 'Exportar e importar suas configurações', 'Export to a file': 'Exportar para um arquivo',
  'Import from a file': 'Importar de um arquivo', 'Settings imported.': 'Configurações importadas.',
  'That is not an UnYouTube settings file. Nothing changed.': 'Este não é um arquivo de configurações do UnYouTube. Nada mudou.',
  'One file holds all your settings, blocked lists, channel speeds and presets. Importing replaces your current settings and adds the presets.':
    'Um arquivo guarda todas as configurações, listas de bloqueio, velocidades por canal e predefinições. Importar substitui as configurações atuais e adiciona as predefinições.',
});

/** 'en' or 'pt': the menuLanguage setting, or YouTube's own language when it is 'auto'. */
TF.menuLang = function menuLang(setting = TF.settings.menuLanguage) {
  if (setting !== 'auto') return setting;
  const lang = document.documentElement ? document.documentElement.lang : '';
  return /^pt/i.test(lang || navigator.language || '') ? 'pt' : 'en';
};

/** Translate a menu text. */
TF.t = (text) => (TF.menuLang() === 'pt' && Object.hasOwn(TF.PT, text) ? TF.PT[text] : text);

/* layout.js: builds the layout stylesheet from settings. Pure CSS, applied on top of the current YouTube UI. */

/** Boolean settings -> CSS applied when the setting is true. */
TF.LAYOUT_RULES = {
  hideShorts: `
    ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts],
    ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
    ytd-guide-entry-renderer:has(a[href="/shorts/"]), ytd-guide-entry-renderer:has(a[title="Shorts"]),
    ytd-mini-guide-entry-renderer:has(a[href="/shorts/"]), ytd-mini-guide-entry-renderer[aria-label="Shorts"],
    ytd-video-renderer:has(a[href^="/shorts/"]),
    grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
    yt-tab-shape[tab-title="Shorts"] { display: none !important; }`,
  hideComments: `ytd-comments#comments { display: none !important; }`,
  hideSearchRecs: `
    ytd-search ytd-shelf-renderer, ytd-search ytd-horizontal-card-list-renderer:not(ytd-video-renderer *),
    ytd-search ytd-reel-shelf-renderer, ytd-search grid-shelf-view-model { display: none !important; }`,
  hideRelated: `#secondary #related, ytd-watch-next-secondary-results-renderer { display: none !important; }`,
  hideHomeFeed: `
    ytd-browse[page-subtype="home"] #header.ytd-rich-grid-renderer,
    ytd-browse[page-subtype="home"] #contents.ytd-rich-grid-renderer,
    ytd-browse[page-subtype="home"] ytd-feed-filter-chip-bar-renderer { display: none !important; }`,
  hideMixes: `
    ytd-radio-renderer, ytd-compact-radio-renderer,
    ytd-rich-item-renderer:has(a[href*="start_radio=1"]), ytd-compact-video-renderer:has(a[href*="start_radio=1"]),
    ytd-video-renderer:has(a[href*="start_radio=1"]), yt-lockup-view-model:has(a[href*="start_radio=1"]) { display: none !important; }`,
  hideSidebar: `ytd-watch-flexy #secondary.ytd-watch-flexy { display: none !important; }`,
  hideLiveChat: `ytd-live-chat-frame#chat, ytd-watch-flexy #chat-container { display: none !important; }`,
  hidePlaylist: `ytd-watch-flexy ytd-playlist-panel-renderer#playlist { display: none !important; }`,
  hideVideoInfo: `ytd-watch-flexy #below ytd-watch-metadata { display: none !important; }`,
  hideChannelRow: `ytd-watch-metadata #owner { display: none !important; }`,
  hideActions: `ytd-watch-metadata #actions { display: none !important; }`,
  hideDescription: `ytd-watch-metadata #description, ytd-watch-metadata #bottom-row { display: none !important; }`,
  hideMerch: `
    ytd-merch-shelf-renderer, ytd-ticket-shelf-renderer, ytd-offer-module-renderer,
    ytd-watch-flexy #ticket-shelf, ytd-watch-flexy #offer-module { display: none !important; }`,
  hideFundraiser: `ytd-donation-shelf-renderer, ytd-donation-unavailable-renderer { display: none !important; }`,
  hideTopBar: `
    #masthead-container.ytd-app { display: none !important; }
    ytd-app { --ytd-masthead-height: 0px !important; --ytd-toolbar-height: 0px !important; }
    ytd-page-manager#page-manager.ytd-app { margin-top: 0 !important; }`,
  hideFullscreenGrid: `.ytp-fullscreen-grid, .ytp-fullscreen-grid-expand-button { display: none !important; }`,
  hideNotifications: `ytd-notification-topbar-button-renderer { display: none !important; }`,
  hideSubscriptions: `
    ytd-guide-entry-renderer:has(a[href="/feed/subscriptions"]), ytd-mini-guide-entry-renderer:has(a[href="/feed/subscriptions"]),
    ytd-guide-section-renderer:has(#guide-section-title a[href="/feed/channels"]),
    ytd-guide-section-renderer:has(ytd-guide-entry-renderer a[href="/feed/channels"]):not(:has(a[href="/"])),
    ytd-guide-collapsible-section-entry-renderer:has(#header-entry a[href="/feed/subscriptions"]),
    ytd-browse[page-subtype="subscriptions"] #primary { display: none !important; }`,
  // The sidebar used to have an Explore section; since late 2026 those links sit in one shared section, so hide entries,
  // and only hide a whole section when it doesn't also hold Home.
  hideExplore: `
    ytd-guide-section-renderer:has(a[href="/gaming"], a[href="/feed/explore"], a[href^="/feed/trending"]):not(:has(a[href="/"])),
    :is(ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer):has(
      a[href^="/feed/trending"], a[href="/feed/explore"], a[href="/gaming"], a[href^="/feed/storefront"], a[href="/feed/charts"],
      a[href="/podcasts"], a[href="/playables"]),
    ytd-guide-collapsible-section-entry-renderer:has(a[href="/gaming"]) ytd-guide-entry-renderer:has(a[href^="/channel/"], a[href^="/@"]) { display: none !important; }`,
  hideMoreFromYouTube: `
    ytd-guide-section-renderer:has(a[href^="https://music.youtube.com"]):not(:has(a[href="/"])),
    ytd-guide-entry-renderer:has(
      a[href^="https://music.youtube.com"], a[href^="https://www.youtubekids.com"], a[href^="https://studio.youtube.com"],
      a[href^="https://tv.youtube.com"], a[href="/premium"], a[href="/labs"]) { display: none !important; }`,
  hideEndCards: `.ytp-ce-element, .ytp-cards-teaser, .ytp-endscreen-content { display: none !important; }`,
  disableAmbientMode: `#cinematics, #cinematics-container { display: none !important; }`,
  squareCorners: `
    ytd-thumbnail, ytd-thumbnail #thumbnail, yt-image img, .yt-core-image, yt-thumbnail-view-model,
    .yt-spec-button-shape-next, .ytSpecButtonShapeNextHost, tp-yt-paper-dialog, ytd-searchbox #container,
    .ytChipShapeChip, .shortsLockupViewModelHostThumbnailParentContainerRounded, .ytThumbnailViewModelHost,
    .ytSearchboxComponentInputBox, .ytSearchboxComponentSearchButton, #search-icon-legacy,
    ytd-rich-item-renderer, #chips yt-chip-cloud-chip-renderer, yt-chip-cloud-chip-renderer #chip-container { border-radius: 0 !important; }`,
  squarePlayer: `
    ytd-player, #ytd-player, ytd-player #container, .html5-video-player, #movie_player,
    #movie_player video { border-radius: 0 !important; }`,
  squareAvatars: `
    #avatar img, yt-img-shadow#avatar, #author-thumbnail img, yt-avatar-shape img,
    .yt-spec-avatar-shape__image, .yt-spec-avatar-shape, .ytSpecAvatarShapeImage { border-radius: 2px !important; }`,
  hideDoodles: `
    ytd-topbar-logo-renderer ytd-yoodle-renderer { display: none !important; }
    ytd-topbar-logo-renderer #logo-icon { display: inline-flex !important; }`,
  topbarShadow: `
    #masthead-container.ytd-app, ytd-masthead { box-shadow: 0 1px 2px rgba(0, 0, 0, .1), 0 1px 4px rgba(0, 0, 0, .08) !important; }`,
  wideSearch: `
    ytd-masthead #center, ytd-masthead yt-searchbox, ytd-masthead ytd-searchbox { flex: 1 1 900px !important; max-width: 900px !important; }`,
  classicSpinner: `
    .ytp-spinner-container, .ytp-spinner-rotator { display: none !important; }
    .ytp-spinner::after {
      content: ''; position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px 0 0 -20px;
      border: 4px solid rgba(255, 255, 255, .25); border-top-color: #fff; border-radius: 50%;
      animation: unyt-spin .8s linear infinite;
    }
    @keyframes unyt-spin { to { transform: rotate(360deg); } }`,
  // Keep 0s: with a tiny value such as 0.01ms, inherited properties transition level by level and the page freezes.
  reduceAnimations: `
    ytd-app *:not(#movie_player *), ytd-app *:not(#movie_player *)::before, ytd-app *:not(#movie_player *)::after {
      transition-duration: 0s !important; transition-delay: 0s !important;
      animation-duration: 0s !important; animation-delay: 0s !important;
    }`,
  compactMasthead: `
    #masthead-container, ytd-masthead { --ytd-masthead-height: 48px; }
    ytd-masthead #container.ytd-masthead { height: 48px !important; }
    ytd-app { --ytd-toolbar-height: 48px !important; }`,
  hideCastButton: `.ytp-remote-button { display: none !important; }`,
  hideVoiceSearch: `#voice-search-button { display: none !important; }`,
  hideMiniGuide: `
    ytd-mini-guide-renderer { display: none !important; }
    /* Once the sidebar was opened, YouTube shrinks it to icons instead of showing the mini guide. */
    ytd-app[mini-guide-visible] tp-yt-app-drawer#guide[persistent] { display: none !important; }
    ytd-app[mini-guide-visible] ytd-page-manager.ytd-app { margin-left: 0 !important; }`,
  classicSubscribe: `
    :is(#subscribe-button, yt-subscribe-button-view-model) :is(.ytSpecButtonShapeNextFilled, .yt-spec-button-shape-next--filled) {
      background: #cc0000 !important; color: #fff !important; border-radius: 2px !important; text-transform: none;
    }
    :is(#subscribe-button, yt-subscribe-button-view-model) :is(.ytSpecButtonShapeNextTonal, .yt-spec-button-shape-next--tonal) {
      border-radius: 2px !important;
    }`,
};

/** String/number settings -> CSS. Each returns '' when the setting is at its default. */
TF.LAYOUT_VALUE_RULES = {
  siteFont: (v) => {
    if (v === 'default') return '';
    const family = v === 'arial' ? 'Arial, Helvetica, sans-serif' : 'Roboto, Arial, sans-serif';
    return `ytd-app, ytd-app *:not(#movie_player *) { font-family: ${family} !important; }`;
  },
  uiScale: (v) => (v === 100 ? '' : `ytd-app { zoom: ${v / 100}; }`),
  videosPerRow: (v) => (v > 0 ? `
    ytd-rich-grid-renderer:not([is-shorts-grid]) { --ytd-rich-grid-items-per-row: ${v} !important; }` : ''),
  accentColor: (v) => (v ? `
    .ytp-play-progress, .ytp-swatch-background-color, .ytp-scrubber-button,
    #progress.ytd-thumbnail-overlay-resume-playback-renderer,
    .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment { background: ${v} !important; }
    .ytp-volume-slider-handle, .ytp-volume-slider-handle::before { background: ${v} !important; }` : ''),
  createButton: (v) => {
    const sel = 'ytd-masthead #end #buttons > ytd-button-renderer';
    if (v === 'hidden') return `${sel} { display: none !important; }`;
    if (v === 'icon') {
      return `${sel} :is(.ytSpecButtonShapeNextButtonTextContent, .yt-spec-button-shape-next__button-text-content) { display: none !important; }
      ${sel} :is(.ytSpecButtonShapeNextHost, .yt-spec-button-shape-next) { padding: 0 8px !important; }
      ${sel} :is(.ytSpecButtonShapeNextIcon, .yt-spec-button-shape-next__icon) { margin: 0 !important; }`;
    }
    return '';
  },
  relatedSize: (v) => {
    if (v === 'default') return '';
    const w = v === 'small' ? 120 : 220;
    return `
      #secondary ytd-compact-video-renderer ytd-thumbnail, #secondary ytd-compact-video-renderer #thumbnail { width: ${w}px !important; flex: none !important; }
      #secondary yt-lockup-view-model .ytLockupViewModelContentImage,
      #secondary yt-lockup-view-model .yt-lockup-view-model-wiz__content-image,
      #secondary yt-lockup-view-model .yt-lockup-view-model__content-image { width: ${w}px !important; flex: none !important; }`;
  },
};

/**
 * Hide options that a broader one already covers: { option: broader option }. The broader option applies their CSS too,
 * because in narrow windows YouTube moves these out of the right column to below the player. The menu grays them out.
 */
TF.COVERED_BY = Object.freeze({ hideRelated: 'hideSidebar', hideLiveChat: 'hideSidebar', hidePlaylist: 'hideSidebar' });

/** Build the full CSS text for a settings object. Pure function (unit-tested). */
TF.buildLayoutCss = function buildLayoutCss(s) {
  const parts = [];
  for (const [key, css] of Object.entries(TF.LAYOUT_RULES)) {
    if (s[key] || s[TF.COVERED_BY[key]]) parts.push(`/* ${key} */${css}`);
  }
  // With both groups of links gone, the sidebar's "More" section would be an empty header.
  if (s.hideExplore && s.hideMoreFromYouTube) {
    parts.push('ytd-guide-collapsible-section-entry-renderer:has(a[href^="https://music.youtube.com"]) { display: none !important; }');
  }
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    const css = rule(s[key]);
    if (css) parts.push(`/* ${key} */${css}`);
  }
  return parts.join('\n');
};

TF.applyLayout = () => TF.injectStyle('unyoutube-layout', TF.buildLayoutCss(TF.settings));

/* live-dvr.js: rewind / fast-forward / jump-to-live controls for livestreams on YouTube's native player. */

/** Seconds within which we treat a window as "no DVR" (streamer disabled rewind). */
TF.DVR_MIN_WINDOW = 30;

/**
 * Compute where a relative seek should land inside the seekable window.
 * Returns { target, toLive }: toLive=true means "jump to the live head" instead of a numeric seek,
 * which keeps the player in its low-latency live mode.
 * Pure function (unit-tested).
 */
TF.computeSeekTarget = function computeSeekTarget({ current, delta, start, end, edgeMargin = 3 }) {
  if (![current, delta, start, end].every(Number.isFinite) || end <= start) {
    return { target: current, toLive: false };
  }
  const raw = current + delta;
  if (raw >= end - edgeMargin) return { target: end, toLive: true };
  return { target: Math.max(start, raw), toLive: false };
};

/** "-1:02:03" style label for seconds behind live; "LIVE" at the edge. Pure function (unit-tested). */
TF.formatBehindLive = function formatBehindLive(seconds, edgeMargin = 3) {
  if (!Number.isFinite(seconds) || seconds <= edgeMargin) return 'LIVE';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `-${h}:${String(m).padStart(2, '0')}:${sec}` : `-${m}:${sec}`;
};

/**
 * Get #movie_player with its page-world API (getProgressState, seekTo, seekToLiveHead, ...).
 * Userscript managers run us in an isolated world where those expando methods are invisible,
 * so look through unsafeWindow (Tampermonkey/Violentmonkey) or wrappedJSObject (Firefox).
 */
TF.getPlayer = function getPlayer() {
  const docs = [];
  try { if (typeof unsafeWindow !== 'undefined') docs.push(unsafeWindow.document); } catch (_) { /* no grant */ }
  docs.push(document);
  for (const doc of docs) {
    const p = doc.getElementById('movie_player');
    if (!p) continue;
    if (typeof p.getProgressState === 'function') return p;
    if (p.wrappedJSObject && typeof p.wrappedJSObject.getProgressState === 'function') return p.wrappedJSObject;
  }
  return null;
};

TF.getVideo = () => document.querySelector('#movie_player video.html5-main-video') || document.querySelector('#movie_player video');

/** Is the current video a live broadcast (including DVR playback of an ongoing stream)? */
TF.isLiveNow = function isLiveNow() {
  const player = TF.getPlayer();
  try {
    const data = player && typeof player.getVideoData === 'function' ? player.getVideoData() : null;
    if (data && typeof data.isLive === 'boolean') return data.isLive;
  } catch (_) { /* API changed */ }
  const el = document.getElementById('movie_player');
  if (el && el.classList.contains('ytp-live')) return true;
  const v = TF.getVideo();
  return !!v && v.duration === Infinity;
};

/** Current position + seekable window, from the player API when available, else from the <video> element. */
TF.getLiveWindow = function getLiveWindow() {
  const player = TF.getPlayer();
  if (player) {
    try {
      const st = player.getProgressState();
      if (st && Number.isFinite(st.seekableStart) && Number.isFinite(st.seekableEnd)) {
        return { current: st.current, start: st.seekableStart, end: st.seekableEnd, source: 'api' };
      }
    } catch (_) { /* fall back */ }
  }
  const v = TF.getVideo();
  if (!v) return null;
  // Fallback: intersect seekable with buffered so we never seek into data the browser can't reach.
  const range = (r) => (r && r.length ? [r.start(0), r.end(r.length - 1)] : null);
  const seek = range(v.seekable);
  const buf = range(v.buffered);
  if (!seek && !buf) return null;
  const start = Math.max(seek ? seek[0] : -Infinity, buf ? buf[0] : -Infinity);
  const end = Math.min(seek && Number.isFinite(seek[1]) ? seek[1] : Infinity, buf ? buf[1] : Infinity);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return { current: v.currentTime, start, end, source: 'video' };
};

TF.liveSeekBy = function liveSeekBy(delta) {
  const win = TF.getLiveWindow();
  if (!win) return;
  const { target, toLive } = TF.computeSeekTarget({ ...win, delta, edgeMargin: TF.settings.liveEdgeMarginSeconds });
  TF.liveSeekTo(target, toLive, win.source);
};

TF.liveSeekTo = function liveSeekTo(target, toLive, source) {
  const player = TF.getPlayer();
  if (player && source !== 'video') {
    if (toLive && typeof player.seekToLiveHead === 'function') return player.seekToLiveHead();
    if (typeof player.seekTo === 'function') return player.seekTo(target, true);
  }
  const v = TF.getVideo();
  if (v) v.currentTime = target;
};

TF.goLive = function goLive() {
  const win = TF.getLiveWindow();
  TF.liveSeekTo(win ? win.end : 0, true, win ? win.source : 'api');
};

TF.LIVE_CSS = `
  .unyt-live-controls { display: inline-flex; align-items: center; gap: 2px; height: 100%; margin-left: 4px; }
  .unyt-live-controls .unyt-btn {
    width: auto; min-width: 36px; padding: 0 6px; font: 500 12px/1 Roboto, Arial, sans-serif; color: #fff;
    opacity: .9; text-shadow: 0 0 2px rgba(0,0,0,.5);
  }
  .unyt-live-controls .unyt-btn:hover { opacity: 1; }
  .unyt-live-controls .unyt-behind { min-width: 56px; font-variant-numeric: tabular-nums; }
  .unyt-live-controls .unyt-behind.unyt-at-edge { color: #f33; }
  .unyt-live-controls[data-dvr="off"] .unyt-seek { opacity: .35; pointer-events: none; }
`;

TF.liveDvr = {
  timer: 0,
  root: null,

  build() {
    const s = TF.settings;
    const withKey = (text, combo) => (combo ? `${text} (${TF.formatShortcut(combo)})` : text);
    const btn = (label, title, onclick, cls = 'unyt-seek') =>
      TF.el('button', { class: `ytp-button unyt-btn ${cls}`, title, 'aria-label': title, text: label, onclick });
    this.behind = btn('LIVE', withKey(TF.t('Jump to live'), s.shortcutGoLive), () => TF.goLive(), 'unyt-behind');
    this.root = TF.el('div', { class: 'unyt-live-controls' }, [
      btn(`−${s.liveLongSkipSeconds}s`, withKey(`${TF.t('Rewind')} ${s.liveLongSkipSeconds}s`, s.shortcutRewind), () => TF.liveSeekBy(-s.liveLongSkipSeconds)),
      btn(`−${s.liveSkipSeconds}s`, `${TF.t('Rewind')} ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(-s.liveSkipSeconds)),
      btn(`+${s.liveSkipSeconds}s`, `${TF.t('Forward')} ${s.liveSkipSeconds}s`, () => TF.liveSeekBy(s.liveSkipSeconds)),
      this.behind,
    ]);
    return this.root;
  },

  mount() {
    const left = document.querySelector('#movie_player .ytp-left-controls');
    if (!left) return false;
    if (this.root && this.root.isConnected) return true;
    left.append(this.build());
    return true;
  },

  unmount() {
    clearInterval(this.timer);
    this.timer = 0;
    if (this.root) this.root.remove();
    this.root = null;
  },

  tick() {
    if (!this.root) return;
    const win = TF.getLiveWindow();
    if (!win) return;
    const dvrOn = win.end - win.start >= TF.DVR_MIN_WINDOW;
    this.root.dataset.dvr = dvrOn ? 'on' : 'off';
    const behindSec = win.end - win.current;
    const label = TF.formatBehindLive(behindSec, TF.settings.liveEdgeMarginSeconds);
    this.behind.textContent = label;
    this.behind.classList.toggle('unyt-at-edge', label === 'LIVE');
    if (!dvrOn) this.behind.title = TF.t('Rewind is disabled for this stream by the streamer');
  },

  refresh() {
    if (!TF.settings.liveDvr || !/^\/(watch|live)/.test(location.pathname) || !TF.isLiveNow()) {
      this.unmount();
      return;
    }
    if (!this.mount()) return;
    this.tick();
    if (!this.timer) this.timer = setInterval(() => this.tick(), 1000);
  },

  init() {
    TF.injectStyle('unyoutube-live', TF.LIVE_CSS);
    const refresh = () => this.refresh();
    TF.onNavigate(refresh);
    // The player is rebuilt / switches videos without a navigation event (e.g. a scheduled stream going live).
    document.addEventListener('yt-player-updated', refresh);
    document.addEventListener('loadedmetadata', refresh, true);
    TF.onSettings((_s, changed) => {
      if (!changed('liveDvr', 'liveSkipSeconds', 'liveLongSkipSeconds', 'liveEdgeMarginSeconds', 'shortcutRewind', 'shortcutGoLive', 'menuLanguage')) return;
      this.unmount();
      refresh();
    });
  },
};

/* features.js: small JS behaviors that CSS can't do (redirects, defaults applied once per video). */

TF.LOGO_TARGETS = Object.freeze({
  home: '/',
  subscriptions: '/feed/subscriptions',
  history: '/feed/history',
  watchLater: '/playlist?list=WL',
});

/** Where should a page load be redirected? Returns a path or null. Pure function (unit-tested). */
TF.redirectFor = function redirectFor(pathname, search, s) {
  const short = s.shortsToWatch && pathname.match(/^\/shorts\/([A-Za-z0-9_-]{11})\/?$/);
  if (short) return `/watch?v=${short[1]}`;
  if (s.homeRedirect === 'subscriptions' && pathname === '/' && !search) return '/feed/subscriptions';
  return null;
};

/**
 * ReRoute Web offers the same Shorts and Home redirects. The first script to redirect a page leaves a note in
 * the tab's sessionStorage, and the other then does not navigate again. Both scripts share this key and format.
 * The note only counts for this page load and target. Returns false when another script is already on it.
 */
TF.claimRedirect = function claimRedirect(path) {
  try {
    const target = new URL(path, location.href).href;
    const page = performance.timeOrigin;
    const last = JSON.parse(sessionStorage.getItem('userscripts:redirect'));
    if (last && last.target === target && last.page === page && Date.now() - last.at < 1500) return false;
    sessionStorage.setItem('userscripts:redirect', JSON.stringify({ target, page, at: Date.now() }));
  } catch (_) { /* no sessionStorage: both scripts may navigate, to the same page */ }
  return true;
};

TF.features = {
  /** Video id we already applied per-video defaults (theater) to, so user changes stick within a video. */
  appliedFor: '',

  redirect() {
    const target = TF.redirectFor(location.pathname, location.search, TF.settings);
    if (target && TF.claimRedirect(target)) location.replace(target);
    return !!target;
  },

  /** Capture-phase click on the masthead logo, before YouTube's SPA router sees it. */
  onClick(e) {
    const target = TF.LOGO_TARGETS[TF.settings.logoTarget];
    if (!target || TF.settings.logoTarget === 'home') return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const logo = e.target instanceof Element && e.target.closest('ytd-topbar-logo-renderer a, a#logo');
    if (!logo) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.assign(target);
  },

  /** Open Shorts links straight in the normal player instead of loading the Shorts page first. */
  onShortsClick(e) {
    if (!TF.settings.shortsToWatch || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element && e.target.closest('a[href^="/shorts/"]');
    if (!a) return;
    const target = TF.redirectFor(new URL(a.href, location.href).pathname, '', TF.settings);
    if (!target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (TF.claimRedirect(target)) location.assign(target);
  },

  /** Last real user input; the idle guard never clicks a dialog the user just opened. */
  lastInput: 0,

  /**
   * Stop the "Video paused. Continue watching?" prompt: keep YouTube's last-activity timestamp (_lact) fresh,
   * and if the prompt still shows while the video is paused, confirm it and resume.
   */
  idleTick() {
    if (!TF.settings.preventIdle || !/^\/watch/.test(location.pathname)) return;
    try {
      const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
      if (typeof w._lact === 'number') w._lact = Date.now();
    } catch (_) { /* no page access */ }
    if (Date.now() - this.lastInput < 5000) return;
    const video = TF.getVideo();
    const dialog = document.querySelector('ytd-popup-container tp-yt-paper-dialog:not([aria-hidden="true"]) yt-confirm-dialog-renderer');
    const shell = dialog && dialog.closest('tp-yt-paper-dialog');
    if (!video || !video.paused || !shell || shell.style.display === 'none' || shell.hidden) return;
    const confirm = dialog.querySelector('#confirm-button button') || dialog.querySelector('#confirm-button');
    if (!confirm) return;
    confirm.click();
    const played = video.play();
    if (played && typeof played.catch === 'function') played.catch(() => {});
  },

  /** Keep the logo's href in sync so middle-click / open-in-new-tab also go to the chosen page. */
  syncLogoHref() {
    const target = TF.LOGO_TARGETS[TF.settings.logoTarget] || '/';
    for (const a of document.querySelectorAll('ytd-topbar-logo-renderer a#logo, ytd-topbar-logo-renderer a')) {
      if (a.getAttribute('href') !== target) a.setAttribute('href', target);
    }
  },

  /** Video id we already switched autoplay off for; a user who turns it back on keeps it for that video. */
  autoplayFor: '',

  /** Turn off the player's "Autoplay next video" toggle once per video. YouTube remembers the choice itself. */
  disableAutoplay() {
    if (!TF.settings.disableAutoplay || !/^\/watch/.test(location.pathname)) return;
    const id = new URLSearchParams(location.search).get('v') || '';
    if (!id || id === this.autoplayFor) return;
    const toggle = document.querySelector('#movie_player .ytp-autonav-toggle-button');
    if (!toggle) return; // player controls not rendered yet; the next event retries
    if (toggle.getAttribute('aria-checked') === 'true') (toggle.closest('button') || toggle).click();
    this.autoplayFor = id;
  },

  /** Per-video defaults: loop, theater mode, autoplay off. */
  onVideo() {
    if (!/^\/watch/.test(location.pathname)) return;
    const s = TF.settings;
    const video = TF.getVideo();
    if (video && s.loopByDefault && !TF.isLiveNow()) video.loop = true;
    TF.features.disableAutoplay();

    const id = new URLSearchParams(location.search).get('v') || '';
    if (!id || id === TF.features.appliedFor) return;
    if (s.theaterByDefault) {
      const flexy = document.querySelector('ytd-watch-flexy');
      const btn = document.querySelector('#movie_player .ytp-size-button');
      if (!flexy || !btn) return; // not rendered yet; the next event retries
      if (!flexy.hasAttribute('theater')) btn.click();
    }
    TF.features.appliedFor = id;
  },

  /** True once the list was expanded on this page load, so a user who collapses it keeps it collapsed. */
  subsExpanded: false,
  subsTimer: 0,

  /** Expand the Subscriptions list in the sidebar ("Show N more"). Returns true when there is nothing left to do. */
  expandSubscriptions() {
    if (!TF.settings.expandSubscriptions || this.subsExpanded) return true;
    for (const list of document.querySelectorAll('ytd-guide-collapsible-entry-renderer')) {
      const section = list.closest('ytd-guide-collapsible-section-entry-renderer') || list.closest('ytd-guide-section-renderer');
      if (!section || !section.querySelector('a[href^="/@"], a[href^="/channel/"]')) continue;
      const expander = list.querySelector('#expander-item');
      if (!expander) continue;
      if (!list.hasAttribute('expanded')) expander.click();
      this.subsExpanded = true;
      return true;
    }
    return false;
  },

  /** YouTube fills the sidebar some time after navigation, or when it is first opened: retry for 10 seconds. */
  watchSubscriptions() {
    clearInterval(this.subsTimer);
    if (this.expandSubscriptions()) return;
    let tries = 0;
    this.subsTimer = setInterval(() => { if (this.expandSubscriptions() || ++tries > 20) clearInterval(this.subsTimer); }, 500);
  },

  init() {
    if (this.redirect()) return;
    document.addEventListener('click', (e) => this.onClick(e), true);
    document.addEventListener('click', (e) => this.onShortsClick(e), true);
    for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, () => { this.lastInput = Date.now(); }, true);
    setInterval(() => this.idleTick(), 10000);
    TF.onNavigate(() => { if (this.redirect()) return; this.syncLogoHref(); this.onVideo(); this.watchSubscriptions(); });
    document.addEventListener('loadedmetadata', () => this.onVideo(), true);
    // The guide is rendered lazily when first opened.
    document.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('#guide-button')) this.watchSubscriptions();
    }, true);
    TF.onSettings((_s, changed) => {
      this.syncLogoHref();
      // Only a change to these options may touch the current video: the user may have left theater mode on purpose.
      if (changed('theaterByDefault')) this.appliedFor = '';
      if (changed('disableAutoplay')) this.autoplayFor = '';
      if (changed('theaterByDefault', 'disableAutoplay', 'loopByDefault')) this.onVideo();
      if (changed('expandSubscriptions')) { this.subsExpanded = false; this.watchSubscriptions(); }
    });
  },
};

/* shortcuts.js: user-defined keyboard shortcuts. Stored as "Alt+KeyU" (modifiers + KeyboardEvent.code). */

/** The combo a keydown stands for, or '' for a bare modifier press. Pure function (unit-tested). */
TF.eventCombo = function eventCombo(e) {
  if (!e.key || /^(Control|Alt|AltGraph|Shift|Meta|Dead|Process|Unidentified)$/.test(e.key) && !e.code) return '';
  if (/^(Control|Alt|Shift|Meta|OS)(Left|Right)$/.test(e.code)) return '';
  // Prefer the letter over the physical key, so shortcuts match the printed label on Dvorak/AZERTY layouts.
  // Alt can turn a letter into a symbol (macOS), in which case only the physical key is left.
  const code = /^[a-z]$/i.test(e.key) ? `Key${e.key.toUpperCase()}` : (e.code || e.key);
  const combo = (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + (e.metaKey ? 'Meta+' : '') + code;
  return TF.SHORTCUT_RE.test(combo) ? combo : '';
};

TF.KEY_LABELS = Object.freeze({
  ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Comma: ',', Period: '.', Slash: '/', Semicolon: ';',
  Quote: '\'', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`',
});

/** "Alt+KeyU" -> "Alt+U". Pure function (unit-tested). */
TF.formatShortcut = function formatShortcut(combo) {
  if (!combo) return '';
  const parts = combo.split('+');
  const code = parts.pop();
  return [...parts, TF.KEY_LABELS[code] || code.replace(/^(Key|Digit)(?=.$)/, '')].join('+');
};

TF.shortcuts = {
  /** True while the settings menu is recording a new combo. */
  recording: false,

  /** Setting -> action. Actions return false when they don't apply, so the key press reaches YouTube. */
  ACTIONS: {
    shortcutMenu: () => TF.panel.toggle(),
    shortcutRewind: () => TF.liveDvr.root ? TF.liveSeekBy(-TF.settings.liveLongSkipSeconds) : false,
    shortcutForward: () => TF.liveDvr.root ? TF.liveSeekBy(TF.settings.liveLongSkipSeconds) : false,
    shortcutGoLive: () => TF.liveDvr.root ? TF.goLive() : false,
    shortcutSlower: () => TF.playback.nudge(-0.25),
    shortcutFaster: () => TF.playback.nudge(0.25),
    shortcutSpeedReset: () => TF.playback.nudge(0),
  },

  onKey(e) {
    if (this.recording) return;
    const combo = TF.eventCombo(e);
    if (!combo) return;
    const name = Object.keys(this.ACTIONS).find((k) => TF.settings[k] === combo);
    if (!name) return;
    const t = (typeof e.composedPath === 'function' && e.composedPath()[0]) || e.target;
    const typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    // The menu shortcut works from the search box too, unless it is a plain key you may want to type.
    if (typing && !(name === 'shortcutMenu' && /^(Ctrl|Alt|Meta)\+/.test(combo))) return;
    if (this.ACTIONS[name]() === false) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  },

  /** Assign a combo; the same combo on another action is cleared so one key never does two things. */
  assign(key, combo) {
    const patch = { [key]: combo };
    if (combo) for (const other of Object.keys(this.ACTIONS)) if (other !== key && TF.settings[other] === combo) patch[other] = '';
    TF.saveSettings(patch);
  },

  init() {
    document.addEventListener('keydown', (e) => this.onKey(e), true);
  },
};

/* playback.js: default speed and quality, speed remembered per channel, speed buttons in the player. */

/** YouTube's quality names, best first, with the label people know them by. */
TF.QUALITIES = Object.freeze([['highres', '4320p'], ['hd2160', '2160p'], ['hd1440', '1440p'], ['hd1080', '1080p'], ['hd720', '720p'],
  ['large', '480p'], ['medium', '360p'], ['small', '240p'], ['tiny', '144p']]);

/** The best available level that does not exceed the preferred one, else the lowest there is. Pure (unit-tested). */
TF.pickQuality = function pickQuality(preferred, available) {
  const order = TF.QUALITIES.map(([id]) => id);
  const have = order.filter((q) => (available || []).includes(q));
  return have.find((q) => order.indexOf(q) >= order.indexOf(preferred)) || have[have.length - 1] || '';
};

/** "UCxxxx = 1.5 # Name" lines -> Map(id -> { rate, name }). Bad lines are skipped. Pure (unit-tested). */
TF.parseChannelSpeeds = function parseChannelSpeeds(text) {
  const out = new Map();
  for (const line of String(text).split('\n')) {
    const m = line.match(/^\s*(UC[\w-]{22})\s*=\s*(\d+(?:\.\d+)?)\s*(?:#\s*(.*?))?\s*$/);
    const rate = m && Number(m[2]);
    if (rate >= 0.25 && rate <= 4) out.set(m[1], { rate, name: m[3] || '' });
  }
  return out;
};

TF.formatChannelSpeeds = (map) => [...map].map(([id, { rate, name }]) => `${id} = ${rate}${name ? ` # ${name}` : ''}`).join('\n');

TF.playback = {
  /** Video ids already handled, so a change you make by hand sticks for that video. */
  speedFor: '',
  qualityFor: '',
  /** When we last set the speed or a video loaded: rate changes right after that are not the user's. */
  settledAt: 0,
  /** A per-channel speed is active; YouTube carries it to the next video, where it must be undone. */
  carried: false,
  saveTimer: 0,
  root: null,

  /** { player, id, live, channel, author } for the video being watched, or null while it is loading or an ad plays. */
  current() {
    if (!/^\/watch/.test(location.pathname)) return null;
    const player = TF.getPlayer();
    const el = document.getElementById('movie_player');
    if (!player || !el || el.classList.contains('ad-showing') || typeof player.getVideoData !== 'function') return null;
    try {
      const data = player.getVideoData();
      const id = data && data.video_id;
      if (!id || id !== new URLSearchParams(location.search).get('v')) return null; // still on the previous video
      const response = typeof player.getPlayerResponse === 'function' ? player.getPlayerResponse() : null;
      const details = response && response.videoDetails;
      return { player, id, live: !!data.isLive, author: data.author || '',
        channel: details && details.videoId === id ? details.channelId || '' : '' };
    } catch (_) { return null; } // API changed
  },

  baseRate() { return TF.settings.defaultSpeed === 'default' ? 1 : Number(TF.settings.defaultSpeed); },

  setRate(player, rate) {
    if (typeof player.setPlaybackRate !== 'function') return;
    this.settledAt = Date.now();
    if (player.getPlaybackRate() !== rate) player.setPlaybackRate(rate);
  },

  apply() {
    const s = TF.settings;
    const cur = this.current();
    if (!cur) return;
    if (this.speedFor !== cur.id) {
      const saved = s.channelSpeedMemory && !cur.live ? TF.parseChannelSpeeds(s.channelSpeeds).get(cur.channel) : null;
      if (cur.live) { if (this.carried || s.defaultSpeed !== 'default') this.setRate(cur.player, 1); }
      else if (saved) this.setRate(cur.player, saved.rate);
      else if (s.defaultSpeed !== 'default' || this.carried) this.setRate(cur.player, this.baseRate());
      this.carried = !!saved;
      this.settledAt = Date.now();
      this.speedFor = cur.id;
    }
    if (s.defaultQuality !== 'default' && this.qualityFor !== cur.id && typeof cur.player.setPlaybackQualityRange === 'function') {
      const q = TF.pickQuality(s.defaultQuality, cur.player.getAvailableQualityLevels());
      if (q) { // the list is empty until the stream starts; the next event retries
        cur.player.setPlaybackQualityRange(q, q);
        this.qualityFor = cur.id;
      }
    }
  },

  /** Remember a speed the user picked. Waits a moment, so holding the mouse for 2x is not saved. */
  onRateChange() {
    this.updateLabel();
    if (!TF.settings.channelSpeedMemory) return;
    clearTimeout(this.saveTimer);
    const cur = this.current();
    if (!cur || cur.live || !cur.channel || this.speedFor !== cur.id) return;
    if (Date.now() - this.settledAt < 1500 || Date.now() - TF.features.lastInput > 3000) return;
    this.saveTimer = setTimeout(() => {
      const now = this.current();
      if (!now || now.id !== cur.id) return;
      const map = TF.parseChannelSpeeds(TF.settings.channelSpeeds);
      const rate = now.player.getPlaybackRate();
      if (rate === this.baseRate()) map.delete(cur.channel);
      else map.set(cur.channel, { rate, name: cur.author.replace(/\s+/g, ' ') });
      this.carried = map.has(cur.channel);
      TF.saveSettings({ channelSpeeds: TF.formatChannelSpeeds(map) });
    }, 1500);
  },

  /** Step the speed by delta; 0 goes back to your default. Returns false when there is no video to change. */
  nudge(delta) {
    const cur = this.current();
    if (!cur || typeof cur.player.setPlaybackRate !== 'function') return false;
    const max = Math.max(2, ...(cur.player.getAvailablePlaybackRates() || []));
    const next = delta ? cur.player.getPlaybackRate() + delta : this.baseRate();
    TF.features.lastInput = Date.now();
    this.settledAt = 0; // this one is the user's choice
    cur.player.setPlaybackRate(Math.min(max, Math.max(0.25, next)));
    return true;
  },

  updateLabel() {
    const video = TF.getVideo();
    if (this.label && video) this.label.textContent = `${+video.playbackRate.toFixed(2)}x`;
  },

  syncButtons() {
    const cur = TF.settings.speedButtons ? this.current() : null;
    if (!cur || cur.live) {
      // Keep the buttons through ads and loading; drop them when they are off, on a live stream, or off the watch page.
      if (this.root && (cur || !TF.settings.speedButtons || !/^\/watch/.test(location.pathname))) { this.root.remove(); this.root = null; }
      return;
    }
    if (!this.root || !this.root.isConnected) {
      const left = document.querySelector('#movie_player .ytp-left-controls');
      if (!left) return;
      const btn = (text, title, delta) => TF.el('button', { class: 'ytp-button unyt-btn', title: TF.t(title), 'aria-label': TF.t(title), text,
        onclick: () => this.nudge(delta) });
      this.label = btn('1x', 'Reset speed', 0);
      this.root = TF.el('div', { class: 'unyt-live-controls unyt-speed' }, [btn('−', 'Slower', -0.25), this.label, btn('+', 'Faster', 0.25)]);
      left.append(this.root);
    }
    this.updateLabel();
  },

  refresh() { this.apply(); this.syncButtons(); },

  init() {
    const refresh = () => this.refresh();
    TF.onNavigate(refresh);
    document.addEventListener('yt-player-updated', refresh);
    document.addEventListener('loadedmetadata', () => { this.settledAt = Date.now(); refresh(); }, true);
    document.addEventListener('playing', refresh, true); // quality levels and post-ad state are known by now
    document.addEventListener('ratechange', () => this.onRateChange(), true);
    TF.onSettings((_s, changed) => {
      if (changed('defaultSpeed', 'channelSpeedMemory')) this.speedFor = '';
      if (changed('defaultQuality')) this.qualityFor = '';
      if (changed('defaultSpeed', 'channelSpeedMemory', 'defaultQuality', 'speedButtons', 'menuLanguage')) {
        if (this.root) { this.root.remove(); this.root = null; }
        refresh();
      }
    });
  },
};

/* filters.js: hide or dim video cards by what they are (watched, live, channel, title), which CSS alone can't tell. */

/** Outer elements that stand for one video in feeds, search, related and channel pages. */
TF.CARD_SELECTOR = 'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, '
  + 'yt-lockup-view-model, ytm-shorts-lockup-view-model';

/** YouTube marks these only with translated text, so they work in English, Portuguese and Spanish. */
TF.UPCOMING_RE = /^(upcoming|premieres?|em breve|brevemente|estreia|próximamente|próximo|estreno)\b/i;
TF.STREAMED_RE = /^(streamed|transmitid[oa]|emitid[oa]|transmisión)\b/i;

/** "@Handle", "https://www.youtube.com/@Handle/videos", "/channel/UC..." or a name -> comparable form. */
TF.channelKey = function channelKey(text) {
  let s = String(text).trim();
  try { s = decodeURIComponent(s); } catch (_) { /* a stray % */ }
  const m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com)?\/?(?:channel\/(UC[\w-]+)|(@[^/?#\s]+))(?:[/?#].*)?$/i);
  return (m ? m[1] || m[2] : s).toLowerCase();
};

/** Text settings -> { channels: Set, keywords: [test] }. Invalid /regex/ lines are ignored. Pure (unit-tested). */
TF.compileFilters = function compileFilters(s) {
  const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean);
  const keywords = [];
  for (const line of lines(s.blockedKeywords)) {
    const re = line.match(/^\/(.+)\/([imsu]*)$/);
    if (!re) { const low = line.toLowerCase(); keywords.push((t) => t.toLowerCase().includes(low)); continue; }
    try { const rx = new RegExp(re[1], re[2].includes('i') ? re[2] : `${re[2]}i`); keywords.push((t) => rx.test(t)); } catch (_) { /* skip */ }
  }
  return { channels: new Set(lines(s.blockedChannels).map(TF.channelKey)), keywords };
};

/** Read what the filters need from a card. */
TF.readCard = function readCard(card) {
  const text = (sel) => { const n = card.querySelector(sel); return n ? n.textContent.trim() : ''; };
  const meta = [...card.querySelectorAll('.ytContentMetadataViewModelMetadataText, #metadata-line > span')].map((n) => n.textContent.trim());
  const badges = [...card.querySelectorAll('badge-shape, ytd-thumbnail-overlay-time-status-renderer')];
  const channels = [];
  for (const a of card.querySelectorAll('a[href^="/@"], a[href^="/channel/"]')) channels.push(a.getAttribute('href'), a.textContent);
  // Related videos show the channel as plain text, first in the metadata.
  channels.push(text('ytd-channel-name #text'), text('.ytContentMetadataViewModelMetadataText'));
  const bar = card.querySelector('[class*="ProgressBarHostWatchedProgressBarSegment"], #progress.ytd-thumbnail-overlay-resume-playback-renderer');
  return {
    title: text('#video-title, .ytLockupMetadataViewModelTitle, h3'),
    channels: channels.map(TF.channelKey).filter(Boolean),
    watched: bar ? parseFloat(bar.style.width) || 0 : 0,
    live: badges.some((b) => b.classList.contains('ytBadgeShapeThumbnailLive') || b.getAttribute('overlay-style') === 'LIVE'),
    upcoming: badges.some((b) => b.getAttribute('overlay-style') === 'UPCOMING' || TF.UPCOMING_RE.test(b.textContent.trim())),
    past: meta.some((t) => TF.STREAMED_RE.test(t)),
  };
};

/** 'hide', 'dim' or '' for one card on a given page. Pure function (unit-tested). */
TF.cardVerdict = function cardVerdict(info, path, s, compiled) {
  if (/^\/(feed\/(history|you|playlists)|playlist)/.test(path)) return ''; // your own lists stay complete
  if (compiled.keywords.some((test) => test(info.title))) return 'hide';
  if (!/^\/(@|channel\/|c\/|user\/)/.test(path) && info.channels.some((c) => compiled.channels.has(c))) return 'hide';
  if (/^\/feed\/subscriptions/.test(path)
    && ((s.hideSubsLive && info.live) || (s.hideSubsUpcoming && info.upcoming) || (s.hideSubsPast && info.past))) return 'hide';
  if (s.watchedVideos !== 'off' && info.watched >= s.watchedThreshold && !/^\/results/.test(path)) return s.watchedVideos;
  return '';
};

TF.FILTER_CSS = `
  [data-unyt-filter="hide"] { display: none !important; }
  [data-unyt-filter="dim"] { opacity: .35; }
  [data-unyt-filter="dim"]:is(:hover, :focus-within) { opacity: 1; }
`;

TF.filters = {
  observer: null,
  timer: 0,
  compiled: null,

  active() {
    const s = TF.settings;
    return s.watchedVideos !== 'off' || s.hideSubsLive || s.hideSubsUpcoming || s.hideSubsPast
      || !!s.blockedChannels.trim() || !!s.blockedKeywords.trim();
  },

  run() {
    this.timer = 0;
    for (const card of document.querySelectorAll(TF.CARD_SELECTOR)) {
      if (card.parentElement && card.parentElement.closest(TF.CARD_SELECTOR)) continue; // judged with its outer card
      const verdict = TF.cardVerdict(TF.readCard(card), location.pathname, TF.settings, this.compiled);
      if ((card.dataset.unytFilter || '') === verdict) continue;
      if (verdict) card.dataset.unytFilter = verdict; else delete card.dataset.unytFilter;
    }
  },

  /** At most one pass per 200 ms, however many nodes YouTube adds. */
  schedule() { if (!this.timer) this.timer = setTimeout(() => this.run(), 200); },

  /** Watch the page only while a filter is on; otherwise this module costs nothing. */
  sync() {
    if (!this.active()) {
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      clearTimeout(this.timer);
      this.timer = 0;
      for (const card of document.querySelectorAll('[data-unyt-filter]')) delete card.dataset.unytFilter;
      return;
    }
    TF.injectStyle('unyoutube-filters', TF.FILTER_CSS);
    this.compiled = TF.compileFilters(TF.settings);
    if (!this.observer) {
      this.observer = new MutationObserver((records) => {
        // The player updates its own nodes constantly; none of them are video cards.
        if (records.some((r) => !(r.target instanceof Element && r.target.closest('#movie_player, ytd-live-chat-frame')))) this.schedule();
      });
      // YouTube reuses card elements for other videos, which shows up as a changed link.
      this.observer.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    }
    this.schedule();
  },

  init() {
    this.sync();
    TF.onNavigate(() => { if (this.observer) this.schedule(); });
    TF.onSettings((_s, changed) => {
      if (changed('watchedVideos', 'watchedThreshold', 'hideSubsLive', 'hideSubsUpcoming', 'hideSubsPast', 'blockedChannels', 'blockedKeywords')) this.sync();
    });
  },
};

/* presets.js: one-click bundles of layout settings. Approximations of an era's look, not recreations. */

/** Settings a preset never touches: what content you hide and how live rewind behaves are personal choices. */
TF.PRESET_KEEP = Object.freeze(['hideShorts', 'hideComments', 'hideRelated', 'liveDvr', 'liveSkipSeconds',
  'liveLongSkipSeconds', 'liveEdgeMarginSeconds', 'homeRedirect', 'logoTarget', 'loopByDefault', 'theaterByDefault',
  'panelTheme', 'mastheadButton', 'hideSearchRecs', 'shortsToWatch', 'preventIdle', 'disableAutoplay',
  'hideHomeFeed', 'hideMixes', 'hideSidebar', 'hideLiveChat', 'hidePlaylist', 'hideVideoInfo', 'hideChannelRow',
  'hideActions', 'hideDescription', 'hideMerch', 'hideFundraiser', 'hideTopBar', 'hideNotifications',
  'hideSubscriptions', 'hideExplore', 'hideMoreFromYouTube', 'hideFullscreenGrid', 'defaultSpeed', 'channelSpeedMemory',
  'channelSpeeds', 'speedButtons', 'defaultQuality', 'watchedVideos', 'watchedThreshold', 'hideSubsLive', 'hideSubsUpcoming',
  'hideSubsPast', 'blockedChannels', 'blockedKeywords', 'shortcutMenu', 'shortcutRewind', 'shortcutForward', 'shortcutGoLive',
  'shortcutSlower', 'shortcutFaster', 'shortcutSpeedReset', 'menuLanguage']);

TF.PRESETS = Object.freeze({
  modern: {
    label: 'Modern clean',
    desc: 'Today\'s YouTube, minus the clutter.',
    settings: { hideEndCards: true, disableAmbientMode: true, hideDoodles: true, createButton: 'icon', hideVoiceSearch: true },
  },
  material2017: {
    label: '2017 Material-ish',
    desc: 'Flat, square, Roboto, red Subscribe.',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, siteFont: 'roboto',
      topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'icon', relatedSize: 'small',
      accentColor: '#ff0000', videosPerRow: 4,
    },
  },
  classic2013: {
    label: '2013 Classic-ish',
    desc: 'Arial, compact bar, small thumbnails.',
    settings: {
      hideEndCards: true, disableAmbientMode: true, squareCorners: true, squarePlayer: true, squareAvatars: true,
      siteFont: 'arial', topbarShadow: true, hideDoodles: true, classicSubscribe: true, createButton: 'hidden',
      hideMiniGuide: true, compactMasthead: true, relatedSize: 'small', classicSpinner: true, hideVoiceSearch: true, reduceAnimations: true,
      accentColor: '#cc181e', uiScale: 90, videosPerRow: 5,
    },
  },
});

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => a[k] === b[k]);
  for (const name of Object.keys(TF.PRESETS)) {
    if (same(TF.presetSettings(name, current), current)) return name;
  }
  return '';
};

/** Settings after applying a preset: look settings reset to defaults, then the preset on top. Pure (unit-tested). */
TF.presetSettings = function presetSettings(name, current) {
  const preset = TF.PRESETS[name];
  if (!preset) return TF.normalizeSettings(current);
  const out = { ...TF.DEFAULTS };
  for (const key of TF.PRESET_KEEP) out[key] = current[key];
  return TF.normalizeSettings({ ...out, ...preset.settings });
};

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

/* settings-panel.js: the settings popover (gear in YouTube's top bar, a shortcut, or the userscript menu).
 *
 * One compact popover with three levels: quick toggles (everyday Hide options + `quick: true` fields) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so YouTube's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

/**
 * Menu entries in display order. `quick: false` keeps a Hide option out of the quick view (All settings and search still
 * have it); `quick: true` adds a field from another section to the quick view's Behavior group.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Hide in feeds and search' },
  { key: 'hideHomeFeed', label: 'Home feed', desc: 'Home shows an empty page instead of recommendations' },
  { key: 'hideShorts', label: 'Shorts', desc: 'Shelves, sidebar entry and search results' },
  { key: 'hideMixes', label: 'Mixes', desc: 'Auto-generated "Mix" playlists in feeds and related' },
  { key: 'hideSearchRecs', label: 'Recommendations in search results', desc: '"People also watched", "For you" and similar rows' },
  { heading: 'Hide on watch page' },
  { key: 'hideSidebar', label: 'Whole right sidebar', desc: 'Related videos, playlist and chat' },
  { key: 'hideRelated', label: 'Related videos' },
  { key: 'hideLiveChat', label: 'Live chat' },
  { key: 'hidePlaylist', label: 'Playlist panel' },
  { key: 'hideComments', label: 'Comments' },
  { key: 'hideEndCards', label: 'End screen and info cards' },
  { key: 'hideVideoInfo', label: 'Everything below the player', desc: 'Title, channel, buttons and description' },
  { key: 'disableAmbientMode', label: 'Ambient mode glow' },
  { key: 'hideChannelRow', label: 'Channel and Subscribe row', quick: false },
  { key: 'hideActions', label: 'Like, Share and Save buttons', quick: false },
  { key: 'hideDescription', label: 'Description', quick: false },
  { key: 'hideMerch', label: 'Merch, tickets and offers', quick: false },
  { key: 'hideFundraiser', label: 'Fundraisers', quick: false },
  { key: 'hideFullscreenGrid', label: 'More videos in fullscreen', desc: 'The grid that slides up from the bottom', quick: false },
  { heading: 'Hide in top bar and sidebar' },
  { key: 'hideTopBar', label: 'Whole top bar', desc: 'The keyboard shortcut still opens this menu' },
  { key: 'hideNotifications', label: 'Notification bell' },
  { key: 'hideSubscriptions', label: 'Subscriptions', desc: 'Sidebar entries and the Subscriptions feed' },
  { key: 'hideExplore', label: 'Explore / Trending' },
  { key: 'hideMoreFromYouTube', label: '"More from YouTube"' },
  { key: 'hideDoodles', label: 'Logo Doodles', desc: 'Always show the normal logo' },
  { section: 'Look', icon: 'look' },
  { key: 'squareCorners', label: 'Square thumbnails, buttons and chips' },
  { key: 'squarePlayer', label: 'Square player corners' },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['roboto', 'Roboto'], ['arial', 'Arial']] },
  { key: 'uiScale', label: 'UI scale', type: 'range', step: 5, unit: '%' },
  { key: 'videosPerRow', label: 'Videos per row', desc: 'Home, Subscriptions and channel pages', type: 'range', zeroLabel: 'Auto' },
  { key: 'accentColor', label: 'Progress bar color', type: 'color' },
  { key: 'classicSpinner', label: 'Classic loading spinner' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { section: 'Top bar', icon: 'topbar' },
  { key: 'compactMasthead', label: 'Compact height' },
  { key: 'topbarShadow', label: 'Shadow under the bar' },
  { key: 'wideSearch', label: 'Wider search box' },
  { key: 'logoTarget', label: 'Logo opens', type: 'select', options: [['home', 'Home'], ['subscriptions', 'Subscriptions'], ['history', 'History'], ['watchLater', 'Watch later']] },
  { key: 'homeRedirect', label: 'Opening Home goes to', type: 'select', options: [['off', 'Home'], ['subscriptions', 'Subscriptions']], quick: true },
  { key: 'createButton', label: 'Create button', type: 'select', options: [['default', 'Default'], ['icon', 'Icon'], ['hidden', 'Hidden']] },
  { key: 'hideVoiceSearch', label: 'Hide voice search' },
  { section: 'Sidebar', icon: 'sidebar' },
  { key: 'hideMiniGuide', label: 'Hide the collapsed icon sidebar' },
  { key: 'expandSubscriptions', label: 'Auto-expand subscriptions' },
  { section: 'Watch page', icon: 'watch' },
  { key: 'theaterByDefault', label: 'Theater mode by default' },
  { key: 'disableAutoplay', label: 'Turn off autoplay', desc: 'Switches off "Autoplay next video"', quick: true },
  { key: 'loopByDefault', label: 'Loop videos by default', desc: 'Not applied to live streams' },
  { key: 'shortsToWatch', label: 'Open Shorts in the normal player' },
  { key: 'preventIdle', label: 'Skip "Continue watching?" pauses' },
  { key: 'relatedSize', label: 'Related thumbnails', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large']] },
  { key: 'classicSubscribe', label: 'Classic red Subscribe button' },
  { key: 'hideCastButton', label: 'Hide Cast button' },
  { section: 'Playback', icon: 'speed' },
  { key: 'defaultSpeed', label: 'Default speed', desc: 'Not applied to live streams', type: 'dropdown',
    options: [['default', 'YouTube default'], ...TF.ENUMS.defaultSpeed.slice(1).map((v) => [v, `${v}x`])] },
  { key: 'defaultQuality', label: 'Preferred quality', desc: 'Or the best one below it', type: 'dropdown',
    options: [['default', 'YouTube default'], ...TF.QUALITIES] },
  { key: 'speedButtons', label: 'Speed buttons in the player' },
  { key: 'channelSpeedMemory', label: 'Remember speed per channel', desc: 'Saves the speed you pick and reuses it on that channel' },
  { key: 'channelSpeeds', label: 'Channel speeds', desc: 'Filled in automatically. Delete a line to forget it.', type: 'text' },
  { section: 'Filters', icon: 'filter' },
  { key: 'watchedVideos', label: 'Watched videos', desc: 'Not applied to search, history or playlists', type: 'select',
    options: [['off', 'Show'], ['dim', 'Dim'], ['hide', 'Hide']] },
  { key: 'watchedThreshold', label: 'Counts as watched from', type: 'range', step: 5, unit: '%' },
  { heading: 'Subscriptions feed' },
  { key: 'hideSubsLive', label: 'Hide live streams' },
  { key: 'hideSubsUpcoming', label: 'Hide upcoming videos' },
  { key: 'hideSubsPast', label: 'Hide past streams' },
  { heading: 'Blocked videos' },
  { key: 'blockedChannels', label: 'Channels', desc: 'One per line: @handle, channel link or exact name', type: 'text' },
  { key: 'blockedKeywords', label: 'Words in the title', desc: 'One per line, or a /regular expression/', type: 'text' },
  { section: 'Livestreams', icon: 'live' },
  { key: 'liveDvr', label: 'Rewind controls', desc: 'Skip and jump-to-live buttons in the player (DVR)' },
  { key: 'liveSkipSeconds', label: 'Short skip', type: 'range', unit: 's', max: 60 },
  { key: 'liveLongSkipSeconds', label: 'Long skip', type: 'range', unit: 's', step: 5, min: 5, max: 600 },
  { key: 'liveEdgeMarginSeconds', label: 'Snap to live within', type: 'range', unit: 's' },
  { section: 'Shortcuts', icon: 'keyboard' },
  { key: 'shortcutMenu', label: 'Open this menu', type: 'key' },
  { key: 'shortcutRewind', label: 'Live: long skip back', type: 'key' },
  { key: 'shortcutForward', label: 'Live: long skip forward', type: 'key' },
  { key: 'shortcutGoLive', label: 'Live: jump to live', type: 'key' },
  { key: 'shortcutSlower', label: 'Slower', type: 'key' },
  { key: 'shortcutFaster', label: 'Faster', type: 'key' },
  { key: 'shortcutSpeedReset', label: 'Reset speed', type: 'key' },
  { section: 'Menu', icon: 'menu' },
  { key: 'menuLanguage', label: 'Menu language', type: 'select', options: [['auto', 'Auto'], ['en', 'English'], ['pt', 'Português']] },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'mastheadButton', label: 'Gear button in the top bar', desc: 'The keyboard shortcut always opens this menu' },
];

/**
 * Section icons: inline SVG drawn on a 24x24 grid with 2px round strokes (no asset files, no icon font).
 * Each entry is a list of [tag, attributes] children of the <svg>.
 */
TF.ICONS = {
  presets: [['path', { d: 'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z' }],
    ['path', { d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z' }]],
  hide: [['path', { d: 'M3 3l18 18' }],
    ['path', { d: 'M10.6 6.1A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a16.6 16.6 0 0 1-2.6 3.2' }],
    ['path', { d: 'M6.5 7.6C4.2 9.2 3 12 3 12s4 6 9 6a8.9 8.9 0 0 0 4.4-1.2' }],
    ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }]],
  look: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z' }],
    ['circle', { cx: '7.5', cy: '11', r: '1.2' }], ['circle', { cx: '10.5', cy: '7', r: '1.2' }], ['circle', { cx: '15.5', cy: '7.5', r: '1.2' }]],
  topbar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M3 9h18' }]],
  sidebar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M9 4v16' }]],
  watch: [['rect', { x: '2', y: '5', width: '20', height: '14', rx: '3' }], ['path', { d: 'M10 9.2v5.6l4.6-2.8z' }]],
  live: [['circle', { cx: '12', cy: '12', r: '2' }],
    ['path', { d: 'M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8' }]],
  menu: [['path', { d: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1' }],
    ['circle', { cx: '15', cy: '6', r: '2' }], ['circle', { cx: '9', cy: '12', r: '2' }], ['circle', { cx: '17', cy: '18', r: '2' }]],
  speed: [['path', { d: 'M4 17a9 9 0 1 1 16 0' }], ['path', { d: 'M12 14l4-5' }], ['circle', { cx: '12', cy: '14', r: '1.2' }]],
  filter: [['path', { d: 'M4 5h16l-6.2 7.2V19l-3.6-2v-4.8z' }]],
  keyboard: [['rect', { x: '2', y: '6', width: '20', height: '12', rx: '2' }], ['path', { d: 'M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10' }]],
  backup: [['path', { d: 'M12 3v11M8 10l4 4 4-4M4 17v3h16v-3' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  back: [['path', { d: 'M15 5l-7 7 7 7' }]],
  chevron: [['path', { d: 'M9 5l7 7-7 7' }]],
};

/** Build an inline SVG icon from TF.ICONS. */
TF.icon = function icon(name, size = 20) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const attrs = { viewBox: '0 0 24 24', width: String(size), height: String(size), fill: 'none', stroke: 'currentColor',
    'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
  for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
  for (const [tag, a] of TF.ICONS[name] || []) {
    const child = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(a)) child.setAttribute(k, v);
    svg.append(child);
  }
  return svg;
};

/**
 * Schema grouped as [{ section, icon, fields: [...], groups: [{ heading, fields }] }].
 * `fields` is flat (search, reset); `groups` keeps optional sub-headings for display ('' = no heading).
 */
TF.schemaSections = function schemaSections() {
  const out = [];
  for (const f of TF.SETTINGS_SCHEMA) {
    if (f.section) { out.push({ section: f.section, icon: f.icon, fields: [], groups: [{ heading: '', fields: [] }] }); continue; }
    const cur = out[out.length - 1];
    if (f.heading) { cur.groups.push({ heading: f.heading, fields: [] }); continue; }
    cur.fields.push(f);
    cur.groups[cur.groups.length - 1].fields.push(f);
  }
  for (const s of out) s.groups = s.groups.filter((g) => g.fields.length);
  return out;
};

/** Resolve the menu theme: 'auto' follows YouTube's own dark mode (html[dark]). */
TF.panelThemeFor = (setting, doc = document) =>
  setting === 'auto' ? (doc.documentElement.hasAttribute('dark') ? 'dark' : 'light') : setting;

/** Color tokens shared by the settings dialog and the quick menu; `data-theme="dark"` on the element switches them. */
TF.themeCss = (sel) => `
  ${sel} {
    --bg: #ffffff; --bg2: #f6f6f8; --bg3: #ececf0; --fg: #111114; --fg2: #5c5c66; --line: #e2e2e8;
    --accent: #e5302f; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
  }
  ${sel}[data-theme="dark"] {
    --bg: #18181b; --bg2: #202024; --bg3: #2b2b31; --fg: #f2f2f5; --fg2: #a1a1ab; --line: #34343b;
    --accent: #ff4e45; --shadow: 0 24px 64px rgba(0, 0, 0, .6);
  }`;

/** Switch and segmented-select styles, shared by both menus (TF.panel.renderControl builds them). */
TF.CONTROLS_CSS = `
  .switch { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 40px; height: 22px; margin: 0;
    border-radius: 11px; background: var(--bg3); border: 1px solid var(--line); cursor: pointer; transition: background .15s; }
  .switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
    background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .35); transition: transform .15s; }
  .switch:checked { background: var(--accent); border-color: var(--accent); }
  .switch:checked::after { transform: translateX(18px); }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;


/** Quick view groups: [{ heading, fields, hides }]: everyday Hide options, then fields marked `quick: true`. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields.filter((f) => f.quick !== false), hides: true })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick);
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra, hides: false });
  return groups;
};

/** "3 hidden" for a group title: its switches that are on. '' at zero. */
TF.hiddenCount = function hiddenCount(fields, s = TF.settings) {
  const n = fields.filter((f) => s[f.key]).length;
  return n ? TF.t(n === 1 ? '1 hidden' : '{n} hidden').replace('{n}', String(n)) : '';
};

/** Why an option is grayed out, or '' when it can be changed. */
TF.coveredNote = function coveredNote(key, s = TF.settings) {
  const by = TF.COVERED_BY[key];
  if (!by || !s[by]) return '';
  return `${TF.t('Already hidden by')} "${TF.t(TF.SETTINGS_SCHEMA.find((f) => f.key === by).label)}"`;
};

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.panel')}
  .panel {
    position: fixed; top: 56px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.4 Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px; border-bottom: 1px solid var(--line); }
  .logo { width: 22px; height: 22px; flex: none; margin-left: 6px; user-select: none; }
  h1 { font-size: 14px; font-weight: 600; margin: 0 4px 0 0; white-space: nowrap; }
  .search { flex: 1; min-width: 60px; height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit; }
  .search::placeholder { color: var(--fg2); }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 5px 12px;
    border-radius: 15px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 30px; height: 30px; flex: none; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  main { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 12px 0 2px; }
  .count { margin-left: 6px; color: var(--fg); text-transform: none; letter-spacing: 0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
  .grid .row { padding: 4px 0; min-height: 30px; border: 0; }
  .grid .row.wide { grid-column: 1 / -1; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 8px 0; border-bottom: 1px solid var(--line); }
  .list .row:last-child { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12px; }
  .row.covered .label { color: var(--fg2); cursor: default; }
  .row.covered .switch { opacity: .45; cursor: default; }
  .empty { color: var(--fg2); padding: 20px 0; text-align: center; }
  .cats { display: flex; flex-direction: column; gap: 2px; margin-top: 8px; }
  .cat { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 10px; border: 0; border-radius: 10px;
    background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer; }
  .cat:hover { background: var(--bg2); }
  .cat .ico { width: 32px; height: 32px; flex: none; border-radius: 8px; display: grid; place-items: center; background: var(--bg2); color: var(--accent); }
  .cat .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .cat .txt span { color: var(--fg2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cat .chev { color: var(--fg2); flex: none; }
  ${TF.CONTROLS_CSS}
  .grid .switch { width: 32px; height: 18px; border-radius: 9px; }
  .grid .switch::after { width: 12px; height: 12px; }
  .grid .switch:checked::after { transform: translateX(14px); }
  .seg button { font-size: 12px; padding: 4px 9px; }
  .range { display: flex; align-items: center; gap: 8px; flex: none; }
  .range input { width: 140px; accent-color: var(--accent); }
  .range output { min-width: 40px; text-align: right; font-variant-numeric: tabular-nums; color: var(--fg2); }
  .color { display: flex; align-items: center; gap: 10px; flex: none; }
  .color input[type="color"] { width: 30px; height: 24px; padding: 0; border: 1px solid var(--line); border-radius: 6px; background: none; cursor: pointer; }
  .color input[type="color"]:disabled { opacity: .35; cursor: default; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; margin-top: 8px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 10px;
    padding: 10px 12px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  .row.stack { flex-direction: column; align-items: stretch; gap: 6px; }
  textarea, .name { width: 100%; padding: 7px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg2);
    color: var(--fg); font: inherit; }
  textarea { min-height: 74px; resize: vertical; font-family: ui-monospace, Consolas, monospace; font-size: 12px; }
  .dd { flex: none; padding: 5px 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg3); color: var(--fg); font: inherit; }
  .key { min-width: 110px; }
  .key.rec { border-color: var(--accent); color: var(--accent); }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .actions .name { flex: 1; width: auto; min-width: 120px; }
  .saved { display: flex; align-items: center; gap: 8px; }
  .saved .preset { flex: 1; }
  .status { min-height: 18px; margin: 8px 0 0; color: var(--fg2); }
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } h1 { display: none; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

/** Own colors, keyed to html[dark]: YouTube's color variables get renamed, which once left a black gear on a black bar. */
TF.GEAR_CSS = `
  #unyt-gear { width: 40px; height: 40px; flex: none; margin-right: 8px; padding: 0; border: 0; border-radius: 50%;
    background: transparent; color: #0f0f0f; cursor: pointer; display: inline-grid; place-items: center; }
  html[dark] #unyt-gear { color: #f1f1f1; }
  #unyt-gear:hover { background: rgba(128, 128, 128, .2); }
`;

TF.panel = {
  host: null,
  /** 'quick' (toggles), 'all' (category list), 'Presets', or a schema section name. */
  view: 'quick',
  query: '',
  anchor: null,
  returnFocus: null,
  /** True while a text field saves itself. */
  quiet: false,
  gearParent: null,
  gearObserver: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (gear); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.view = 'quick';
    this.query = '';
    this.host = TF.el('div', { id: 'unyt-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    const panel = TF.el('div', {
      class: 'panel', role: 'dialog', 'aria-labelledby': 'unyt-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main')]);
    // Keep YouTube's global hotkeys (k, j, l, f, /...) from firing while the panel has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      panel.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(panel);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    root.querySelector('.search').focus();
  },

  /** Save a text field that is still being edited; removing it from the page would drop the text. */
  commitText() {
    const active = this.root && this.root.activeElement;
    if (active && active.tagName === 'TEXTAREA') active.blur();
  },

  close() {
    if (!this.isOpen()) return;
    this.commitText();
    document.removeEventListener('pointerdown', this.onOutside, true);
    TF.shortcuts.recording = false;
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(p.host) || (p.anchor && path.includes(p.anchor))) return;
    p.close();
  },

  /** One step up: search -> view, category -> All settings -> quick toggles. Returns false at the top. */
  back() {
    if (this.query) this.setQuery('');
    else if (this.view === 'quick') return false;
    else this.go(this.view === 'all' ? 'quick' : 'all');
    return true;
  },

  go(view) {
    this.commitText();
    this.view = view;
    this.query = '';
    this.render();
    const main = this.root.querySelector('main');
    main.scrollTop = 0;
    const first = main.querySelector('button, input');
    (first || this.root.querySelector('.search')).focus();
  },

  setQuery(q) {
    this.query = q.trim().toLowerCase();
    const search = this.root.querySelector('.search');
    if (search && !q) search.value = '';
    this.renderMain();
  },

  onKey(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (!this.back()) this.close();
  },

  title() {
    if (this.view === 'quick') return 'UnYouTube';
    return TF.t(this.view === 'all' ? 'All settings' : this.view);
  },

  render() {
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: TF.t('Search settings'), 'aria-label': TF.t('Search settings'), value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: `${TF.t('Back')} (Esc)`, 'aria-label': TF.t('Back'), 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'unyt-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: TF.t('All settings'), 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: TF.t('Close'), 'aria-label': TF.t('Close'), onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
  },

  matches(f, section = '') {
    const q = this.query;
    if (!q) return true;
    const words = [section, f.label, f.desc || '', ...(f.options || []).map(([, text]) => text)];
    // English always matches too, so names from the README work in any menu language.
    return `${words.join(' ')} ${words.map(TF.t).join(' ')}`.toLowerCase().includes(q);
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.fields.filter((f) => this.matches(f, s.section));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: TF.t(s.section) }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `${TF.t('No settings match')} \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else if (this.view === 'Backup') main.append(...this.renderBackup());
    else main.append(...this.renderSection(this.view));
  },

  renderQuick() {
    return TF.quickGroups().flatMap((g, i) => {
      const count = g.hides ? TF.hiddenCount(g.fields) : '';
      const title = TF.el('h2', { id: `unyt-group-${i}` }, [TF.t(g.heading), count ? ' ' : null, count ? TF.el('span', { class: 'count', text: count }) : null]);
      return [title, TF.el('div', { class: 'grid', role: 'group', 'aria-labelledby': title.id }, g.fields.map((f) => {
        const id = `unyt-${f.key}`;
        const covered = TF.coveredNote(f.key);
        return TF.el('div', {
          class: `row${f.type === 'select' ? ' wide' : ''}${covered ? ' covered' : ''}`, 'data-key': f.key, title: covered || (f.desc ? TF.t(f.desc) : null),
        }, [
          TF.el('label', { class: 'label', for: id, text: TF.t(f.label) }),
          this.renderControl(f, id),
        ]);
      }))];
    });
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => TF.t(p.label)).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => TF.t(f.label)).join(', ') })),
      { name: 'Backup', icon: 'backup', hint: TF.t('Export and import your settings') }];
    return TF.el('nav', { class: 'cats', 'aria-label': TF.t('Categories') }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: TF.t(c.name) }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: TF.t(g.heading) }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    out.push(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `${TF.t('Reset')}: ${TF.t(s.section)}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
    return out;
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: TF.t('One click sets the look. What you hide, redirects, watch-page defaults and live settings stay as they are.') }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: TF.t(p.label) }), TF.el('span', { text: TF.t(p.desc || '') })]))),
      TF.el('h2', { text: TF.t('My presets') }),
      TF.el('p', { class: 'desc', text: TF.t('Saves every setting except your blocked lists and channel speeds.') }),
      ...TF.userPresets.list().map((p) => TF.el('div', { class: 'saved', 'data-user-preset': p.name }, [
        TF.el('button', { class: 'preset', 'aria-pressed': String(TF.userPresets.isActive(p)), onclick: () => { TF.userPresets.load(p.name); this.renderMain(); } },
          [TF.el('b', { text: p.name })]),
        TF.el('button', { class: 'icon-btn', title: TF.t('Delete'), 'aria-label': `${TF.t('Delete')} ${p.name}`,
          onclick: () => { TF.userPresets.remove(p.name); this.renderMain(); } }, [TF.icon('close', 16)]),
      ])),
      this.renderPresetForm(),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: TF.t('Reset everything'), 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ];
  },

  renderPresetForm() {
    const name = TF.el('input', { class: 'name', type: 'text', maxlength: '40', placeholder: TF.t('Preset name'), 'aria-label': TF.t('Preset name') });
    return TF.el('form', { class: 'actions', onsubmit: (e) => {
      e.preventDefault();
      if (!name.value.trim()) return;
      TF.userPresets.save(name.value);
      this.renderMain();
    } }, [name, TF.el('button', { class: 'btn', type: 'submit', text: TF.t('Save current settings'), 'data-action': 'save-preset' })]);
  },

  renderBackup() {
    const status = TF.el('p', { class: 'status', role: 'status' });
    const file = TF.el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async (e) => {
      const picked = e.target.files[0];
      e.target.value = '';
      if (!picked) return;
      const ok = picked.size < 5e6 && TF.importData(await picked.text());
      if (this.isOpen() && this.view === 'Backup') this.root.querySelector('.status').textContent = TF.t(ok ? 'Settings imported.' : 'That is not an UnYouTube settings file. Nothing changed.');
    } });
    return [
      TF.el('p', { class: 'desc', text: TF.t('One file holds all your settings, blocked lists, channel speeds and presets. Importing replaces your current settings and adds the presets.') }),
      TF.el('div', { class: 'actions' }, [
        TF.el('button', { class: 'btn', text: TF.t('Export to a file'), 'data-action': 'export', onclick: () => {
          const url = URL.createObjectURL(new Blob([TF.exportData()], { type: 'application/json' }));
          TF.el('a', { href: url, download: 'unyoutube-settings.json' }).click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        } }),
        TF.el('button', { class: 'btn', text: TF.t('Import from a file'), 'data-action': 'import', onclick: () => file.click() }),
        file,
      ]),
      status,
    ];
  },

  renderField(f) {
    const id = `unyt-${f.key}`;
    const covered = TF.coveredNote(f.key);
    const desc = covered || (f.desc ? TF.t(f.desc) : '');
    const label = TF.el('label', { class: 'label', for: id }, [TF.t(f.label), desc ? TF.el('span', { class: 'desc', text: desc }) : null]);
    return TF.el('div', { class: `row${f.type === 'text' ? ' stack' : ''}${covered ? ' covered' : ''}`, 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') {
      return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': TF.t(f.label), id },
        f.options.map(([value, text]) => TF.el('button', {
          role: 'radio', 'aria-checked': String(s[f.key] === value), 'data-value': value, text: TF.t(text),
          onclick: () => save(value),
        })));
    }
    if (f.type === 'dropdown') {
      const select = TF.el('select', { class: 'dd', id, onchange: (e) => save(e.target.value) },
        f.options.map(([value, text]) => TF.el('option', { value, text: TF.t(text) })));
      select.value = s[f.key];
      return select;
    }
    if (f.type === 'text') {
      const area = TF.el('textarea', { id, rows: '4', spellcheck: 'false', onchange: (e) => {
        // Saving happens when the field loses focus, often because another control was pressed: re-rendering now would
        // remove that control before its click arrives.
        this.quiet = true;
        save(e.target.value);
        this.quiet = false;
      } });
      area.value = s[f.key];
      return area;
    }
    if (f.type === 'key') return this.renderKey(f, id);
    if (f.type === 'range') {
      const [rmin, rmax] = TF.RANGES[f.key] || [0, 100];
      const min = Math.max(f.min ?? rmin, rmin);
      const max = Math.min(f.max ?? rmax, rmax);
      const out = TF.el('output', { for: id, text: this.formatRange(f, s[f.key]) });
      const input = TF.el('input', {
        type: 'range', id, min: String(min), max: String(max), step: String(f.step || 1), value: String(s[f.key]),
        oninput: (e) => { out.textContent = this.formatRange(f, Number(e.target.value)); },
        onchange: (e) => save(Number(e.target.value)),
      });
      return TF.el('div', { class: 'range' }, [input, out]);
    }
    if (f.type === 'color') {
      const on = !!s[f.key];
      const color = TF.el('input', {
        type: 'color', value: s[f.key] || '#ff0000', disabled: !on, 'aria-label': TF.t(f.label),
        onchange: (e) => save(e.target.value),
      });
      const sw = TF.el('input', {
        type: 'checkbox', class: 'switch', role: 'switch', id, checked: on,
        onchange: (e) => save(e.target.checked ? color.value : ''),
      });
      return TF.el('div', { class: 'color' }, [color, sw]);
    }
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: 'switch', id, checked: !!s[f.key], disabled: !!TF.coveredNote(f.key),
      onchange: (e) => save(e.target.checked),
    });
  },

  /** Button that records the next key press. Backspace or Delete turns the shortcut off, Esc cancels. */
  renderKey(f, id) {
    const text = () => TF.formatShortcut(TF.settings[f.key]) || TF.t('Off');
    const stop = () => { TF.shortcuts.recording = false; btn.classList.remove('rec'); btn.textContent = text(); };
    const btn = TF.el('button', {
      class: 'btn key', id, text: text(), title: TF.t('Click, then press the keys. Backspace turns it off.'),
      onclick: () => { TF.shortcuts.recording = true; btn.classList.add('rec'); btn.textContent = TF.t('Press keys...'); },
      onblur: stop,
      onkeydown: (e) => {
        if (!btn.classList.contains('rec')) return;
        e.preventDefault();
        e.stopPropagation();
        const plain = !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey;
        if (plain && e.key === 'Escape') { stop(); return; }
        const combo = plain && /^(Backspace|Delete)$/.test(e.key) ? '' : TF.eventCombo(e);
        if (!combo && !/^(Backspace|Delete)$/.test(e.key)) return; // only a modifier so far
        TF.shortcuts.recording = false;
        TF.shortcuts.assign(f.key, combo);
        stop();
      },
    });
    return btn;
  },

  formatRange(f, v) {
    if (v === 0 && f.zeroLabel) return TF.t(f.zeroLabel);
    return `${v}${f.unit || ''}`;
  },

  /** Re-render after a settings change (here, another tab or a preset), keeping the view, focus and scroll. */
  refreshValues(changed) {
    if (this.quiet) return;
    const root = this.root;
    const main = root.querySelector('main');
    const scroll = main.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const ds = (active && active.dataset) || {};
    const inner = ds.value ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    // Don't wipe text being typed when something else saves (another tab, a remembered channel speed).
    if (active && active.matches('textarea, .name')) return;
    if (changed && changed('menuLanguage')) this.render(); else this.renderMain();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input, main [data-key="' + row.dataset.key + '"] :is(select, textarea, .key)'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) (target.disabled ? root.querySelector('.search') : target).focus();
  },

  /** Gear button in YouTube's top bar, next to notifications. */
  syncMastheadButton() {
    const existing = document.getElementById('unyt-gear');
    if (!TF.settings.mastheadButton) { if (existing) existing.remove(); return; }
    if (existing) return;
    const buttons = document.querySelector('ytd-masthead #end #buttons');
    if (!buttons) return;
    // The gear goes next to #buttons, not into it: YouTube redraws the inside of #buttons and would drop it.
    // Should YouTube redraw the outer row as well, put the gear back (with a limit, so we never fight in a loop).
    const parent = buttons.parentElement;
    if (this.gearParent !== parent) {
      this.gearParent = parent;
      let restores = 0;
      if (this.gearObserver) this.gearObserver.disconnect();
      this.gearObserver = new MutationObserver(() => {
        if (!document.getElementById('unyt-gear') && ++restores <= 10) this.syncMastheadButton();
      });
      this.gearObserver.observe(parent, { childList: true });
    }
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '24'], ['height', '24'], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1L11 21h4l.4-2.9a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z');
    svg.append(path);
    const btn = TF.el('button', {
      id: 'unyt-gear', title: TF.t('UnYouTube settings'), 'aria-label': TF.t('UnYouTube settings'),
      'aria-haspopup': 'dialog',
      onclick: () => this.toggle(btn),
    }, [svg]);
    TF.injectStyle('unyoutube-gear', TF.GEAR_CSS);
    parent.insertBefore(btn, buttons);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    TF.onSettings((_s, changed) => { this.syncMastheadButton(); if (this.isOpen()) this.refreshValues(changed); });
    TF.onNavigate(() => this.syncMastheadButton());
    // On first load the masthead renders after our first navigation hook; retry for a few seconds.
    let tries = 0;
    const retry = setInterval(() => {
      this.syncMastheadButton();
      if (document.getElementById('unyt-gear') || !TF.settings.mastheadButton || ++tries > 20) clearInterval(retry);
    }, 500);
  },
};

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

})();
