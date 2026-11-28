/* Command palette: press Ctrl+K (⌘K on a Mac) or "/" to jump anywhere on the page or run an action.
   Most commands reuse a control that already exists (the theme button, the gallery trigger, ...),
   so the palette never duplicates logic. It uses i18n, syncScrollLock() and goToSection()
   from the files loaded before it. */
'use strict';

// GITHUB_USER comes from github.js, which loads before this file.
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`;
const SOURCE_CODE_URL = 'https://github.com/howiskhaled/202338530-KhaledAlanazi-assignment4';

// Lowercases and drops accents and Arabic vowel marks, so "حوّل" matches "حول".
function normalizeForSearch(value) {
  return value.toLocaleLowerCase().normalize('NFKD').replace(/[̀-ًͯ-ٰٟ]/g, '');
}

// Does every character of `needle` appear in `text`, in order? ("gthb" matches "github")
function isSubsequence(needle, text) {
  let position = 0;
  for (const character of text) {
    if (character === needle[position]) position += 1;
    if (position === needle.length) return true;
  }
  return needle.length === 0;
}

function initCommandPalette() {
  const dialog = document.getElementById('palette');
  const trigger = document.getElementById('palette-open');
  const mobileTrigger = document.getElementById('palette-open-mobile');
  if (typeof dialog.showModal !== 'function') return;
  const input = document.getElementById('palette-input');
  const list = document.getElementById('palette-list');
  const empty = document.getElementById('palette-empty');
  const status = document.getElementById('palette-status');
  const mobileMenu = document.getElementById('mobile-menu');
  const motionButton = document.getElementById('motion-toggle');
  const root = document.documentElement;
  const isDark = () => root.dataset.theme === 'dark';
  const isMotionStopped = () => root.classList.contains('motion-paused');

  // A label is a function of the language, so the palette can search English and the current language.
  const fixedLabel = (id) => (lang) => i18n.t(`palette.cmd.${id}`, {}, lang);
  const goTo = (id, selector, keywords) => ({ id, kind: 'go', label: fixedLabel(id), keywords, run: () => goToSection(selector) });
  const clickControl = (selector) => () => document.querySelector(selector).click();
  // Opens the visitor panel's path for one role, then scrolls to it.
  const showPath = (role, keywords) => ({
    id: role, kind: 'do', label: fixedLabel(role), keywords,
    run: () => { clickControl(`[data-role="${role}"]`)(); goToSection('#visitor'); }
  });

  const COMMANDS = [
    goTo('home', '#home', 'top start hero intro'),
    goTo('about', '#about', 'me who bio'),
    goTo('work', '#projects', 'projects portfolio mizanyti apps'),
    goTo('github', '#github', 'repositories repos code api'),
    goTo('toolkit', '#skills', 'skills tools languages'),
    goTo('curiosity', '#curiosity', 'wikipedia learn fact article'),
    goTo('contact', '#contact', 'email message form hello'),
    {
      id: 'theme', kind: 'do', keywords: 'dark light mode appearance colour color',
      label: (lang) => i18n.t(isDark() ? 'theme.light' : 'theme.dark', {}, lang),
      run: clickControl('#theme-toggle')
    },
    {
      id: 'language', kind: 'do', keywords: 'arabic english translate عربي',
      label: (lang) => i18n.t(i18n.language === 'ar' ? 'palette.cmd.langEn' : 'palette.cmd.langAr', {}, lang),
      run: clickControl('[data-language-toggle]')
    },
    {
      id: 'motion', kind: 'do', keywords: 'animation pause play reduce',
      label: (lang) => i18n.t(isMotionStopped() ? 'motion.play' : 'motion.pause', {}, lang),
      available: () => !motionButton.disabled,
      run: clickControl('#motion-toggle')
    },
    { id: 'gallery', kind: 'do', label: fixedLabel('gallery'), keywords: 'screenshots images photos app', run: clickControl('[data-gallery-open]') },
    {
      id: 'fact', kind: 'do', label: fixedLabel('fact'), keywords: 'wikipedia random new learn',
      run: () => { goToSection('#curiosity'); clickControl('#fact-next')(); }
    },
    { id: 'profile', kind: 'do', label: fixedLabel('profile'), keywords: 'github social account', run: () => window.open(GITHUB_PROFILE_URL, '_blank', 'noopener') },
    { id: 'source', kind: 'do', label: fixedLabel('source'), keywords: 'github repository code assignment', run: () => window.open(SOURCE_CODE_URL, '_blank', 'noopener') },
    showPath('recruiter', 'hiring job visitor path'),
    showPath('student', 'classmate course visitor path'),
    showPath('curious', 'explore browse visitor path')
  ];

  let query = '';
  let results = [];
  let active = 0;

  // Returns a rank (lower is better) or null when the command does not match the query.
  function rank(command) {
    if (!query) return 0;
    const own = normalizeForSearch(command.label(i18n.language));
    const english = normalizeForSearch(command.label('en'));
    const keywords = normalizeForSearch(command.keywords);
    const tokens = query.split(/\s+/);
    let total = 0;
    for (const token of tokens) {
      const inLabel = Math.min(...[own.indexOf(token), english.indexOf(token)].filter((index) => index >= 0), Infinity);
      if (inLabel !== Infinity) { total += inLabel; continue; }
      const inKeywords = keywords.indexOf(token);
      if (inKeywords < 0) { total = null; break; }
      total += 100 + inKeywords;
    }
    if (total !== null) return total;
    // A last, looser chance: the letters in order ("gthb" finds "github").
    const squashed = query.replace(/\s+/g, '');
    return squashed.length >= 2 && isSubsequence(squashed, english) ? 500 : null;
  }

  function setActive(index, scroll = true) {
    active = index;
    list.querySelectorAll('[role="option"]').forEach((option, position) => {
      option.setAttribute('aria-selected', String(position === active));
      if (position === active && scroll) option.scrollIntoView({ block: 'nearest' });
    });
    input.setAttribute('aria-activedescendant', results.length ? `palette-option-${active}` : '');
  }

  function render() {
    results = COMMANDS
      .filter((command) => !command.available || command.available())
      .map((command, order) => ({ command, order, score: rank(command) }))
      .filter((entry) => entry.score !== null)
      .sort((a, b) => a.score - b.score || a.order - b.order)
      .map((entry) => entry.command);

    list.replaceChildren(...results.map((command, index) => {
      const option = document.createElement('li');
      option.id = `palette-option-${index}`;
      option.className = 'palette__option';
      option.setAttribute('role', 'option');
      option.dataset.index = String(index);
      const label = document.createElement('span');
      label.textContent = command.label(i18n.language);
      const kind = document.createElement('span');
      kind.className = 'palette__kind';
      kind.textContent = i18n.t(`palette.group.${command.kind}`);
      option.append(label, kind);
      return option;
    }));

    const none = results.length === 0;
    list.hidden = none;
    empty.hidden = !none;
    if (none) {
      document.getElementById('palette-empty-title').textContent = i18n.t('palette.empty', { query: `⁨${input.value.trim()}⁩` });
      document.getElementById('palette-empty-hint').textContent = i18n.t('palette.emptyHint');
    }
    status.textContent = none ? i18n.t('palette.empty', { query: input.value.trim() }) : i18n.t('palette.count', { count: i18n.number(results.length) });
    setActive(0, false);
  }

  function run(command) {
    dialog.close();
    // Wait one frame so the dialog finishes closing before the command moves focus or scrolls.
    requestAnimationFrame(() => command.run());
  }

  function open() {
    // Never stack the palette on top of another dialog (gallery, menu).
    if (document.querySelector('dialog[open]')) return;
    query = '';
    input.value = '';
    render();
    dialog.showModal();
    syncScrollLock();
    input.focus();
  }

  input.addEventListener('input', () => {
    query = normalizeForSearch(input.value.trim());
    render();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) setActive((active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } else if (event.key === 'Home' && results.length) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && results.length) {
      event.preventDefault();
      setActive(results.length - 1);
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      run(results[active]);
    }
  });
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) run(results[Number(option.dataset.index)]);
  });
  list.addEventListener('mousemove', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option && Number(option.dataset.index) !== active) setActive(Number(option.dataset.index), false);
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', syncScrollLock);

  // Ctrl/⌘ + K toggles the palette; "/" opens it unless the visitor is typing somewhere.
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && (event.key.toLowerCase() === 'k' || event.code === 'KeyK')) {
      event.preventDefault();
      if (dialog.open) dialog.close(); else open();
    } else if ((event.key === '/' || event.code === 'Slash') && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const typing = event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]');
      if (typing) return;
      event.preventDefault();
      open();
    }
  });

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const shortcut = isMac ? '⌘K' : 'Ctrl K';
  document.getElementById('palette-shortcut').textContent = shortcut;
  // The accessible name must contain the visible shortcut text, so it is set here and after each language change.
  const nameTrigger = () => trigger.setAttribute('aria-label', `${i18n.t('palette.open')} ${shortcut}`);
  nameTrigger();
  trigger.hidden = false;
  mobileTrigger.hidden = false;
  trigger.addEventListener('click', open);
  mobileTrigger.addEventListener('click', () => {
    mobileMenu.close();
    syncScrollLock();
    open();
  });
  // Labels change with the language and with the theme and motion state, so redraw if it is open.
  document.addEventListener('languagechange', () => {
    nameTrigger();
    if (dialog.open) render();
  });
}

initCommandPalette();
