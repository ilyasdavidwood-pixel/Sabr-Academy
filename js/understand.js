'use strict';

// Keep the reader scoped so shared site scripts cannot redeclare its variables.
(function () {
function initialiseUnderstand() {

// Surah names and ayah counts only. Quran text and commentary remain on Quran.com.
const raw = `Al-Fatihah|الفاتحة|7
Al-Baqarah|البقرة|286
Ali 'Imran|آل عمران|200
An-Nisa|النساء|176
Al-Ma'idah|المائدة|120
Al-An'am|الأنعام|165
Al-A'raf|الأعراف|206
Al-Anfal|الأنفال|75
At-Tawbah|التوبة|129
Yunus|يونس|109
Hud|هود|123
Yusuf|يوسف|111
Ar-Ra'd|الرعد|43
Ibrahim|إبراهيم|52
Al-Hijr|الحجر|99
An-Nahl|النحل|128
Al-Isra|الإسراء|111
Al-Kahf|الكهف|110
Maryam|مريم|98
Taha|طه|135
Al-Anbiya|الأنبياء|112
Al-Hajj|الحج|78
Al-Mu'minun|المؤمنون|118
An-Nur|النور|64
Al-Furqan|الفرقان|77
Ash-Shu'ara|الشعراء|227
An-Naml|النمل|93
Al-Qasas|القصص|88
Al-'Ankabut|العنكبوت|69
Ar-Rum|الروم|60
Luqman|لقمان|34
As-Sajdah|السجدة|30
Al-Ahzab|الأحزاب|73
Saba|سبأ|54
Fatir|فاطر|45
Ya-Sin|يس|83
As-Saffat|الصافات|182
Sad|ص|88
Az-Zumar|الزمر|75
Ghafir|غافر|85
Fussilat|فصلت|54
Ash-Shuraa|الشورى|53
Az-Zukhruf|الزخرف|89
Ad-Dukhan|الدخان|59
Al-Jathiyah|الجاثية|37
Al-Ahqaf|الأحقاف|35
Muhammad|محمد|38
Al-Fath|الفتح|29
Al-Hujurat|الحجرات|18
Qaf|ق|45
Adh-Dhariyat|الذاريات|60
At-Tur|الطور|49
An-Najm|النجم|62
Al-Qamar|القمر|55
Ar-Rahman|الرحمن|78
Al-Waqi'ah|الواقعة|96
Al-Hadid|الحديد|29
Al-Mujadila|المجادلة|22
Al-Hashr|الحشر|24
Al-Mumtahanah|الممتحنة|13
As-Saf|الصف|14
Al-Jumu'ah|الجمعة|11
Al-Munafiqun|المنافقون|11
At-Taghabun|التغابن|18
At-Talaq|الطلاق|12
At-Tahrim|التحريم|12
Al-Mulk|الملك|30
Al-Qalam|القلم|52
Al-Haqqah|الحاقة|52
Al-Ma'arij|المعارج|44
Nuh|نوح|28
Al-Jinn|الجن|28
Al-Muzzammil|المزمل|20
Al-Muddaththir|المدثر|56
Al-Qiyamah|القيامة|40
Al-Insan|الإنسان|31
Al-Mursalat|المرسلات|50
An-Naba|النبأ|40
An-Nazi'at|النازعات|46
'Abasa|عبس|42
At-Takwir|التكوير|29
Al-Infitar|الانفطار|19
Al-Mutaffifin|المطففين|36
Al-Inshiqaq|الانشقاق|25
Al-Buruj|البروج|22
At-Tariq|الطارق|17
Al-A'la|الأعلى|19
Al-Ghashiyah|الغاشية|26
Al-Fajr|الفجر|30
Al-Balad|البلد|20
Ash-Shams|الشمس|15
Al-Layl|الليل|21
Ad-Duhaa|الضحى|11
Ash-Sharh|الشرح|8
At-Tin|التين|8
Al-'Alaq|العلق|19
Al-Qadr|القدر|5
Al-Bayyinah|البينة|8
Az-Zalzalah|الزلزلة|8
Al-'Adiyat|العاديات|11
Al-Qari'ah|القارعة|11
At-Takathur|التكاثر|8
Al-'Asr|العصر|3
Al-Humazah|الهمزة|9
Al-Fil|الفيل|5
Quraysh|قريش|4
Al-Ma'un|الماعون|7
Al-Kawthar|الكوثر|3
Al-Kafirun|الكافرون|6
An-Nasr|النصر|3
Al-Masad|المسد|5
Al-Ikhlas|الإخلاص|4
Al-Falaq|الفلق|5
An-Nas|الناس|6`;

const surahs = raw.split('\n').map((line, i) => {
  const [name, arabic, count] = line.split('|');
  return { id: i + 1, name, arabic, count: Number(count) };
});
const translations = [
  ['131', 'The Clear Quran — Mustafa Khattab'],
  ['20', 'Saheeh International'],
  ['85', 'M. A. S. Abdel Haleem'],
  ['84', 'Mufti Taqi Usmani']
];
const translationIds = new Set(translations.map(([id]) => id));
const STORAGE_KEY = 'sabr-understand-v1';
const $ = (id) => document.getElementById(id);
// Accept both the initial and revised Understand HTML.
const required = ['surah', 'ayah', 'length', 'translation', 'passage-form', 'quran-frame'];
const missing = required.filter(id => !$(id));
if (missing.length) throw new Error('Missing Understand page elements: ' + missing.join(', '));
const defaults = {
  surah: 1, ayah: 1, length: 5, mode: 'translation',
  translation: '131', wordByWord: false
};
const validInt = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
const normalise = (value) => {
  const input = value && typeof value === 'object' ? value : {};
  const s = { ...defaults };
  if (validInt(input.surah, 1, 114)) s.surah = input.surah;
  if (validInt(input.ayah, 1, surahs[s.surah - 1].count)) s.ayah = input.ayah;
  if ([1, 5, 10].includes(input.length)) s.length = input.length;
  if (['translation', 'tafsir'].includes(input.mode)) s.mode = input.mode;
  if (translationIds.has(input.translation)) s.translation = input.translation;
  s.wordByWord = input.wordByWord === true;
  return s;
};
const endOf = (s) => Math.min(surahs[s.surah - 1].count, s.ayah + (s.mode === 'tafsir' ? 1 : s.length) - 1);
const keyOf = (s) => [s.surah, s.ayah, endOf(s), s.mode, s.translation, s.wordByWord].join(':');
let state = { ...defaults };
let saved = [];
let storageAvailable = true;
try {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (stored) {
    state = normalise(stored.current);
    const seen = new Set();
    if (Array.isArray(stored.saved)) {
      saved = stored.saved.slice(0, 100).filter((item) => item && typeof item === 'object')
        .map(normalise).filter((item) => {
          const key = keyOf(item);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    }
  }
} catch {
  // A damaged or blocked local store must not stop the reader.
}

function message(text) {
  $('notice').textContent = text;
}
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ current: state, saved }));
    storageAvailable = true;
    return true;
  } catch {
    storageAvailable = false;
    message('Browser storage is unavailable. Changes will last only until this page is closed.');
    return false;
  }
}

function populate(select, options) {
  select.replaceChildren(...options.map(([value, label]) => {
    const option = document.createElement('option');
    option.value = String(value);
    option.textContent = label;
    return option;
  }));
}
populate($('surah'), surahs.map(s => [s.id, `${s.id}. ${s.name} — ${s.arabic}`]));
populate($('translation'), translations);
function syncSurah(reset = false) {
  const surah = surahs[Number($('surah').value) - 1] || surahs[0];
  $('ayah').max = String(surah.count);
  if (reset || Number($('ayah').value) > surah.count) $('ayah').value = '1';
  $('surah-count').textContent = `${surah.count} ayahs`;
}

function syncForm() {
  $('surah').value = String(state.surah);
  $('ayah').value = String(state.ayah);
  $('length').value = String(state.length);
  $('translation').value = state.translation;
  $('word-by-word').checked = state.wordByWord;
  syncSurah();
  document.querySelectorAll('[data-mode]').forEach(button => {
    if (!['translation', 'tafsir'].includes(button.dataset.mode)) {
      button.hidden = true;
      return;
    }
    button.setAttribute('aria-pressed', String(button.dataset.mode === state.mode));
  });
  $('length-field').hidden = state.mode === 'tafsir';
  const fields = $('ayah-fields') || $('length-field')?.parentElement;
  if (fields) fields.classList.toggle('single-field', state.mode === 'tafsir');
  // If an old page is still cached, hide its former comparison controls.
  const oldCompare = $('compare-field');
  if (oldCompare) oldCompare.hidden = true;
  $('tafsir-panel').hidden = state.mode !== 'tafsir';
}

function formState(mode = state.mode) {
  return normalise({
    surah: Number($('surah').value),
    ayah: Number($('ayah').value),
    length: Number($('length').value),
    mode,
    translation: $('translation').value,
    wordByWord: $('word-by-word').checked
  });
}

// The official Quran.com embed supports a maximum of ten ayahs per range.
// ID 57 is transliteration; use it alongside the named meaning translations.
function readerURL(s, theme) {
  const end = endOf(s);
  const ids = ['57', s.translation];
  const url = new URL('https://quran.com/embed/v1');
  url.search = new URLSearchParams({
    verses: `${s.surah}:${s.ayah}${end > s.ayah ? '-' + end : ''}`,
    translations: ids.join(','),
    mushaf: 'kfgqpc_v2',
    locale: 'en',
    theme,
    showArabic: 'true',
    showTranslationName: 'true',
    audio: 'true',
    wbw: String(s.wordByWord),
    wbwTransliteration: 'true',
    tafsir: 'false',
    lessons: 'false',
    reflections: 'false',
    answers: 'false'
  });
  return url.href;
}

function loadReader(force = false) {
  const url = readerURL(state, document.documentElement.dataset.theme);
  const frame = $('quran-frame');
  if (force || frame.getAttribute('src') !== url) {
    $('load-status').textContent = 'Loading Quran.com…';
    frame.src = url;
  }
}
$('quran-frame').addEventListener('load', () => {
  // Cross-origin frames cannot be inspected here. Do not claim content loaded successfully.
  $('load-status').textContent = 'Arabic and transliteration are supplied by Quran.com.';
});

function render() {
  syncForm();
  const surah = surahs[state.surah - 1];
  const end = endOf(state);
  const verseLabel = end === state.ayah ? `Ayah ${state.ayah}` : `Ayahs ${state.ayah}–${end}`;
  $('passage-ref').textContent = `Surah ${state.surah} · ${verseLabel}`;
  $('passage-title').textContent = surah.name;
  $('passage-arabic').textContent = surah.arabic;
  $('range-label').textContent = `${state.ayah}${end !== state.ayah ? '–' + end : ''} of ${surah.count}`;
  $('prev').disabled = state.surah === 1 && state.ayah === 1;
  $('next').disabled = state.surah === 114 && end === surah.count;
  const reader = new URL(`https://quran.com/${state.surah}/${state.ayah}`);
  reader.searchParams.set('translations', ['57', state.translation].join(','));
  $('external').href = reader.href;

  const tafsirBase = `https://quran.com/${state.surah}%3A${state.ayah}/tafsirs/`;
  $('tafsir-ref').textContent = `${surah.name} ${state.ayah}`;
  $('tafsir-ibn-kathir').href = tafsirBase + 'en-tafisr-ibn-kathir';
  $('tafsir-maarif').href = tafsirBase + 'en-tafsir-maarif-ul-quran';
  $('tafsir-tazkir').href = tafsirBase + 'tazkirul-quran-en';
  loadReader();
  renderSaved();
}

// Progressive enhancement: the original source links still work if the dialog
// is absent (for example, if an older HTML file is cached).
function setupTafsirDialog() {
  const dialog = $('tafsir-dialog');
  const frame = $('tafsir-frame');
  const close = $('tafsir-close');
  const original = $('tafsir-original');
  const title = $('tafsir-dialog-title');
  const reference = $('tafsir-dialog-reference');
  if (!dialog || !frame || !close || !original || !title || !reference ||
      typeof dialog.showModal !== 'function') return;

  const sources = [
    ['tafsir-ibn-kathir', 'Ibn Kathir (Abridged)'],
    ['tafsir-maarif', 'Ma’arif al-Qur’an'],
    ['tafsir-tazkir', 'Tazkirul Quran']
  ];
  let opener = null;

  for (const [id, name] of sources) {
    const card = $(id);
    if (!card) continue;
    card.addEventListener('click', event => {
      // Respect the browser's normal modified-click/open-in-new-tab behaviour.
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          (event.button !== undefined && event.button !== 0)) return;
      const url = card.href;
      if (!url) return;
      const surah = surahs[state.surah - 1];
      title.textContent = name;
      reference.textContent = `${surah.name} · Ayah ${state.ayah}`;
      original.href = url;
      frame.title = `${name} — ${surah.name} ${state.ayah}, Quran.com`;
      opener = card;
      // If the dialog is unavailable, let the original link navigate as before.
      try {
        dialog.showModal();
      } catch {
        return;
      }
      event.preventDefault();
      frame.src = url;
      close.focus();
    });
  }

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  // Native dialog handles Escape and keeps keyboard focus within the popup.
  dialog.addEventListener('close', () => {
    frame.src = 'about:blank';
    if (opener) opener.focus();
    opener = null;
  });
}

function commit(next) {
  state = normalise(next);
  persist();
  render();
}

function navigate(direction) {
  const amount = state.mode === 'tafsir' ? 1 : state.length;
  let { surah, ayah } = state;
  if (direction > 0) {
    if (endOf(state) < surahs[surah - 1].count) ayah = endOf(state) + 1;
    else if (surah < 114) { surah++; ayah = 1; }
    else return;
  } else {
    if (ayah > 1) ayah = Math.max(1, ayah - amount);
    else if (surah > 1) {
      surah--;
      ayah = Math.max(1, surahs[surah - 1].count - amount + 1);
    } else return;
  }
  commit({ ...state, surah, ayah });
}

$('passage-form').addEventListener('submit', event => {
  event.preventDefault();
  if (event.currentTarget.reportValidity()) commit(formState());
});
$('surah').addEventListener('change', () => {
  syncSurah(true);
  commit(formState());
});
$('translation').addEventListener('change', () => {
  if ($('passage-form').reportValidity()) commit(formState());
});
for (const id of ['length', 'word-by-word']) {
  $(id).addEventListener('change', () => {
    if ($('passage-form').reportValidity()) commit(formState());
  });
}
document.querySelectorAll('[data-mode]').forEach(button => {
  button.addEventListener('click', () => {
    if ($('passage-form').reportValidity()) commit(formState(button.dataset.mode));
  });
});
document.querySelectorAll('[data-passage]').forEach(button => {
  button.addEventListener('click', () => {
    const [surah, ayah] = button.dataset.passage.split(':').map(Number);
    commit({ ...state, surah, ayah, length: button.dataset.passage === '2:255' ? 1 : state.length });
  });
});
$('prev').addEventListener('click', () => navigate(-1));
$('next').addEventListener('click', () => navigate(1));
$('reload').addEventListener('click', () => loadReader(true));

function renderSaved() {
  const isSaved = saved.some(p => keyOf(p) === keyOf(state));
  $('save-passage').setAttribute('aria-pressed', String(isSaved));
  $('save-passage').textContent = isSaved ? '★ Saved' : '☆ Save';
  $('saved-count').textContent = `${saved.length} saved`;
  $('empty-saved').hidden = saved.length > 0;
  const rows = saved.map(item => {
    const li = document.createElement('li');
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'open-saved';
    const title = document.createElement('strong');
    const end = endOf(item);
    title.textContent = `${surahs[item.surah - 1].name} · ${item.ayah}${end > item.ayah ? '–' + end : ''}`;
    const detail = document.createElement('small');
    const primary = translations.find(([id]) => id === item.translation)[1];
    detail.textContent = item.mode === 'tafsir' ? 'Tafsir' : primary;
    open.append(title, detail);
    open.addEventListener('click', () => {
      commit(item);
      $('passage-title').scrollIntoView({ block: 'center' });
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove saved ' + title.textContent);
    remove.addEventListener('click', () => {
      saved = saved.filter(p => keyOf(p) !== keyOf(item));
      if (persist()) message('Passage removed.');
      renderSaved();
    });
    li.append(open, remove);
    return li;
  });
  $('saved-list').replaceChildren(...rows);
}

$('save-passage').addEventListener('click', () => {
  const exists = saved.some(p => keyOf(p) === keyOf(state));
  if (exists) saved = saved.filter(p => keyOf(p) !== keyOf(state));
  else {
    if (saved.length >= 100) { message('You have 100 saved passages. Remove one to save another.'); return; }
    saved.unshift({ ...state });
  }
  if (persist()) message(exists ? 'Passage removed.' : 'Passage saved on this device.');
  renderSaved();
});

// Match the existing site's theme preference keys.
function applyTheme(theme, remember = false) {
  document.documentElement.dataset.theme = theme;
  $('theme').textContent = theme === 'dark' ? '◐  Light mode' : '◐  Dark mode';
  if (remember) {
    try {
      localStorage.setItem('sabr-theme', theme);
      localStorage.setItem('theme', theme);
      localStorage.setItem('sabrTheme', theme);
    } catch {}
  }
}
let theme = 'dark';
try {
  for (const key of ['sabr-theme', 'theme', 'sabrTheme']) {
    const value = (localStorage.getItem(key) || '').replace(/^"|"$/g, '');
    if (['dark', 'light'].includes(value)) { theme = value; break; }
  }
} catch {}
applyTheme(theme);
$('theme').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  loadReader();
});
$('menu').addEventListener('click', () => {
  const expanded = $('sidebar').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', String(expanded));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('sidebar').classList.contains('open')) {
    $('sidebar').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
    $('menu').focus();
  }
});

render();
setupTafsirDialog();
}

function start() {
  try {
    initialiseUnderstand();
  } catch (error) {
    console.error('Sabr Academy Understand:', error);
    const status = document.getElementById('load-status');
    if (status) status.textContent = 'Reader controls could not load. Make sure both updated Understand files have been uploaded, then refresh.';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
})();
