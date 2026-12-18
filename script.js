const DB_NAME = 'MyNotesDB';
const STORE_NAME = 'notes';
let db;
let notes = [];
let activeId = null;
let saveTimer;
let assistantOpen = false;
let assistantTab = 'all';
let currentIssues = [];

const $ = (id) => document.getElementById(id);

// Theme preferences: Minimalis, Dark, and Alam.
const THEME_STORAGE_KEY = 'notiva-theme';
const AVAILABLE_THEMES = ['minimalis', 'dark', 'alam'];

function applyTheme(theme, persist = true) {
  const selectedTheme = AVAILABLE_THEMES.includes(theme) ? theme : 'minimalis';
  document.documentElement.dataset.theme = selectedTheme;
  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    const isSelected = button.dataset.themeChoice === selectedTheme;
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  if (persist) {
    try { localStorage.setItem(THEME_STORAGE_KEY, selectedTheme); }
    catch (error) { console.warn('Theme preference could not be saved.', error); }
  }
}

function initThemeSettings() {
  let savedTheme = 'minimalis';
  try { savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'minimalis'; }
  catch (error) { console.warn('Theme preference could not be loaded.', error); }
  applyTheme(savedTheme, false);

  const toggle = $('themeSettingsToggle');
  const panel = $('themeSettingsPanel');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => {
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
    toggle.classList.toggle('is-open', willOpen);
  });

  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    button.addEventListener('click', () => applyTheme(button.dataset.themeChoice));
  });
}

const noteList = $('noteList');
const emptyList = $('emptyList');
const editorEmpty = $('editorEmpty');
const editorForm = $('editorForm');
const titleInput = $('noteTitle');
const contentInput = $('noteContent');
const assistantPanel = $('assistantPanel');
const assistantToggleBtn = $('assistantToggleBtn');
const issueBadge = $('issueBadge');
const assistantList = $('assistantList');
const assistantSummary = $('assistantSummary');
const applyAllBtn = $('applyAllBtn');
const vocabLookupWrap = $('vocabLookupWrap');
const vocabSearchInput = $('vocabSearchInput');
const wordStats = $('wordStats');

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function store(mode = 'readonly') {
  return db.transaction(STORE_NAME, mode).objectStore(STORE_NAME);
}

function getAllNotes() {
  return new Promise((resolve, reject) => {
    const request = store().getAll();
    request.onsuccess = () => resolve(request.result.sort((a, b) => b.updatedAt - a.updatedAt));
    request.onerror = () => reject(request.error);
  });
}

function saveToDatabase(note) {
  return new Promise((resolve, reject) => {
    const request = store('readwrite').put(note);
    request.onsuccess = resolve;
    request.onerror = () => reject(request.error);
  });
}

function deleteFromDatabase(id) {
  return new Promise((resolve, reject) => {
    const request = store('readwrite').delete(id);
    request.onsuccess = resolve;
    request.onerror = () => reject(request.error);
  });
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(timestamp) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(timestamp));
}

function renderList() {
  const query = $('searchInput').value.trim().toLowerCase();
  const filtered = notes.filter(note =>
    (note.title || '').toLowerCase().includes(query) ||
    (note.content || '').toLowerCase().includes(query)
  );
  noteList.innerHTML = '';
  emptyList.classList.toggle('hidden', filtered.length > 0);
  $('noteCount').textContent = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`;

  filtered.forEach(note => {
    const item = document.createElement('div');
    item.className = `note-item${note.id === activeId ? ' active' : ''}`;
    const title = document.createElement('strong');
    title.textContent = note.title || 'Untitled note';
    const preview = document.createElement('p');
    preview.textContent = (note.content || 'No additional text').replace(/\s+/g, ' ').slice(0, 65);
    const date = document.createElement('time');
    date.textContent = formatDate(note.updatedAt);
    item.append(title, preview, date);
    item.addEventListener('click', () => openNote(note.id));
    noteList.appendChild(item);
  });
}

function showEditor(show) {
  editorEmpty.classList.toggle('hidden', show);
  editorForm.classList.toggle('hidden', !show);
}

function openNote(id) {
  const note = notes.find(entry => entry.id === id);
  if (!note) return;
  activeId = id;
  titleInput.value = note.title;
  contentInput.value = note.content;
  $('noteDate').textContent = `Last edited ${formatDate(note.updatedAt)}`;
  $('saveStatus').textContent = 'All changes saved';
  showEditor(true);
  renderList();
  runWritingAnalysis();
}

async function createNote() {
  const now = Date.now();
  const note = { id: makeId(), title: '', content: '', createdAt: now, updatedAt: now };
  await saveToDatabase(note);
  notes.unshift(note);
  openNote(note.id);
  titleInput.focus();
}

function scheduleSave() {
  $('saveStatus').textContent = 'Saving...';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveCurrentNote, 350);
  runWritingAnalysis();
}

async function saveCurrentNote() {
  if (!activeId) return;
  const note = notes.find(entry => entry.id === activeId);
  if (!note) return;
  note.title = titleInput.value.trim();
  note.content = contentInput.value;
  note.updatedAt = Date.now();
  await saveToDatabase(note);
  $('saveStatus').textContent = 'All changes saved';
  $('noteDate').textContent = `Last edited ${formatDate(note.updatedAt)}`;
  renderList();
}

async function deleteCurrentNote() {
  if (!activeId) return;
  const confirmed = confirm('Delete this note? This action cannot be undone.');
  if (!confirmed) return;
  await deleteFromDatabase(activeId);
  notes = notes.filter(note => note.id !== activeId);
  activeId = null;
  showEditor(false);
  renderList();
}

function formatContentForPrint(content) {
  const normalized = String(content || '').replace(/\r\n/g, '\n');
  if (!normalized.trim()) {
    return '<p class="empty-note"><em>No content</em></p>';
  }
  const paragraphs = normalized.split(/\n{2,}/);
  return paragraphs
    .map((paragraph) => {
      const lines = escapeHtml(paragraph).replace(/\n/g, '<br>');
      return `<p>${lines || '&nbsp;'}</p>`;
    })
    .join('');
}

function exportCurrentNote() {
  if (!activeId) return;
  clearTimeout(saveTimer);
  saveCurrentNote().then(() => {
    const note = notes.find(entry => entry.id === activeId);
    const safeTitle = (note.title || 'Untitled note').replace(/[\\/:*?"<>|]/g, '-');
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow pop-ups to export your note as PDF.');
      return;
    }
    const escapedTitle = escapeHtml(note.title || 'Untitled note');
    const formattedContent = formatContentForPrint(note.content);
    printWindow.document.write(`<!DOCTYPE html><html lang="en-US"><head><meta charset="UTF-8"><title>${safeTitle}</title>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap">
      <style>
        *{box-sizing:border-box}
        body{font-family:'DM Sans',sans-serif;color:#525b54;background:#ffffff;max-width:720px;margin:48px auto;padding:0 28px;font-size:14px;line-height:1.9}
        h1{font-family:'Playfair Display',Georgia,serif;font-size:29px;font-weight:600;color:#292b2b;margin:0;line-height:1.25;overflow-wrap:anywhere}
        .date{font-family:'DM Sans',sans-serif;color:#a1a8a2;font-size:11px;margin:10px 0 24px}
        .content{font-family:'DM Sans',sans-serif;color:#525b54;font-size:14px;line-height:1.9;overflow-wrap:anywhere}
        .content p{margin:0 0 1.15em 0;white-space:pre-wrap;tab-size:4}
        .content p:last-child{margin-bottom:0}
        .empty-note{color:#a1a8a2}
        @page{margin:20mm}
      </style></head><body><h1>${escapedTitle}</h1>
      <div class="date">Last edited ${formatDate(note.updatedAt)} · My Notes</div>
      <div class="content">${formattedContent}</div>
      <script>
        (function(){
          var printed = false;
          function triggerPrint(){
            if (printed) return;
            printed = true;
            window.print();
          }
          window.onload = function(){
            if (document.fonts && document.fonts.ready) {
              Promise.race([
                document.fonts.ready,
                new Promise(function(resolve){ setTimeout(resolve, 1200); })
              ]).then(triggerPrint);
            } else {
              triggerPrint();
            }
          };
        })();
      <\/script>
      </body></html>`);
    printWindow.document.close();
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function updateWordStats() {
  if (!window.WritingAssistant || !wordStats) return;
  const stats = window.WritingAssistant.getStats(contentInput.value);
  wordStats.textContent = `${stats.words} ${stats.words === 1 ? 'word' : 'words'} · ${stats.chars} chars · ${stats.readingTime}`;
}

function runWritingAnalysis() {
  updateWordStats();
  if (!window.WritingAssistant) return;
  const titleIssues = window.WritingAssistant.analyzeText(titleInput.value, 'title')
    .filter((item) => item.category !== 'vocabulary');
  const contentIssues = window.WritingAssistant.analyzeText(contentInput.value, 'content');
  currentIssues = [...titleIssues, ...contentIssues];

  const fixableCount = currentIssues.filter((item) => item.category === 'spelling' || item.category === 'grammar').length;
  if (fixableCount > 0) {
    issueBadge.textContent = String(fixableCount);
    issueBadge.classList.remove('hidden');
  } else {
    issueBadge.classList.add('hidden');
  }

  if (assistantOpen) {
    renderAssistant();
  }
}

function applySuggestion(issue, chosenReplacement) {
  const input = issue.targetField === 'title' ? titleInput : contentInput;
  const text = input.value;
  if (text.slice(issue.start, issue.end) !== issue.original) {
    runWritingAnalysis();
    return;
  }
  const replacement = chosenReplacement !== undefined ? chosenReplacement : issue.replacement;
  input.value = text.slice(0, issue.start) + replacement + text.slice(issue.end);
  scheduleSave();
}

function applyAllFixes() {
  if (!window.WritingAssistant) return;
  let changed = false;

  ['title', 'content'].forEach((field) => {
    const input = field === 'title' ? titleInput : contentInput;
    let text = input.value;
    for (let pass = 0; pass < 3; pass++) {
      const fixable = window.WritingAssistant
        .analyzeText(text, field)
        .filter((item) => item.category === 'spelling' || item.category === 'grammar')
        .sort((a, b) => b.start - a.start);
      if (fixable.length === 0) break;

      let passChanged = false;
      let lastStart = Infinity;
      for (const issue of fixable) {
        if (issue.end <= lastStart && text.slice(issue.start, issue.end) === issue.original) {
          text = text.slice(0, issue.start) + issue.replacement + text.slice(issue.end);
          lastStart = issue.start;
          passChanged = true;
          changed = true;
        }
      }
      if (!passChanged) break;
    }
    input.value = text;
  });

  if (changed) {
    scheduleSave();
  }
}

function renderAssistant() {
  if (!assistantList) return;
  const showVocabSearch = assistantTab === 'vocabulary';
  vocabLookupWrap.classList.toggle('hidden', !showVocabSearch);

  const filtered = assistantTab === 'all'
    ? currentIssues
    : currentIssues.filter((item) => item.category === assistantTab);

  const spellingCount = currentIssues.filter((i) => i.category === 'spelling').length;
  const grammarCount = currentIssues.filter((i) => i.category === 'grammar').length;
  const vocabCount = currentIssues.filter((i) => i.category === 'vocabulary').length;

  assistantSummary.textContent = `${spellingCount} spelling · ${grammarCount} grammar · ${vocabCount} vocabulary`;
  applyAllBtn.classList.toggle('hidden', spellingCount + grammarCount === 0);

  assistantList.innerHTML = '';

  if (showVocabSearch && vocabSearchInput.value.trim()) {
    const matches = window.WritingAssistant.lookupVocabulary(vocabSearchInput.value);
    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'assistant-empty';
      empty.textContent = `No vocabulary matches found for "${vocabSearchInput.value.trim()}".`;
      assistantList.appendChild(empty);
      return;
    }
    matches.forEach((entry) => {
      const card = document.createElement('div');
      card.className = 'suggestion-card';
      const top = document.createElement('div');
      top.className = 'suggestion-top';
      const badges = document.createElement('div');
      badges.className = 'suggestion-badges';
      const badge = document.createElement('span');
      badge.className = 'badge vocabulary';
      badge.textContent = 'Thesaurus';
      const label = document.createElement('strong');
      label.style.fontSize = '12px';
      label.textContent = entry.word;
      badges.append(badge, label);
      top.appendChild(badges);

      const reason = document.createElement('div');
      reason.className = 'suggestion-reason';
      reason.textContent = entry.reason;

      const chips = document.createElement('div');
      chips.className = 'synonym-chips';
      entry.alternatives.forEach((alt) => {
        const chip = document.createElement('span');
        chip.className = 'synonym-chip';
        chip.textContent = alt;
        chip.title = 'Click to copy to clipboard';
        chip.addEventListener('click', () => {
          if (navigator.clipboard) navigator.clipboard.writeText(alt).catch(() => {});
          chip.textContent = `${alt} ✓`;
          setTimeout(() => { chip.textContent = alt; }, 900);
        });
        chips.appendChild(chip);
      });

      card.append(top, reason, chips);
      assistantList.appendChild(card);
    });
    return;
  }

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'assistant-empty';
    empty.textContent = assistantTab === 'all'
      ? 'Great job! No spelling, grammar, or vocabulary issues detected.'
      : `No ${assistantTab} suggestions found in this note.`;
    assistantList.appendChild(empty);
    return;
  }

  filtered.forEach((issue) => {
    const card = document.createElement('div');
    card.className = 'suggestion-card';

    const top = document.createElement('div');
    top.className = 'suggestion-top';

    const badges = document.createElement('div');
    badges.className = 'suggestion-badges';

    const badge = document.createElement('span');
    badge.className = `badge ${issue.category}`;
    badge.textContent = issue.category;

    const diff = document.createElement('span');
    diff.className = 'suggestion-diff';
    if (issue.category === 'vocabulary') {
      diff.innerHTML = `<span class="suggestion-old">${escapeHtml(issue.original)}</span>→ stronger alternatives`;
    } else {
      diff.innerHTML = `<span class="suggestion-old">${escapeHtml(issue.original)}</span><span class="suggestion-new">${escapeHtml(issue.replacement)}</span>`;
    }

    badges.append(badge, diff);
    top.appendChild(badges);

    if (issue.category !== 'vocabulary') {
      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'apply-btn';
      applyBtn.textContent = 'Apply';
      applyBtn.addEventListener('click', () => applySuggestion(issue));
      top.appendChild(applyBtn);
    }

    const reason = document.createElement('div');
    reason.className = 'suggestion-reason';
    reason.textContent = issue.reason;

    card.append(top, reason);

    if (issue.category === 'vocabulary' && Array.isArray(issue.alternatives)) {
      const chips = document.createElement('div');
      chips.className = 'synonym-chips';
      issue.alternatives.forEach((alt) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'synonym-chip';
        chip.textContent = alt;
        chip.title = `Replace "${issue.original}" with "${alt}"`;
        chip.addEventListener('click', () => applySuggestion(issue, alt));
        chips.appendChild(chip);
      });
      card.appendChild(chips);
    }

    assistantList.appendChild(card);
  });
}

function toggleAssistant() {
  assistantOpen = !assistantOpen;
  assistantPanel.classList.toggle('hidden', !assistantOpen);
  assistantToggleBtn.classList.toggle('active', assistantOpen);
  if (assistantOpen) {
    runWritingAnalysis();
    renderAssistant();
  }
}

async function init() {
  initThemeSettings();
  try {
    db = await openDatabase();
    notes = await getAllNotes();
    renderList();
  } catch (error) {
    console.error(error);
    alert('Your browser could not open the notes database. Please use a modern browser and enable site storage.');
  }
  titleInput.setAttribute('lang', 'en-US');
  titleInput.setAttribute('spellcheck', 'true');
  contentInput.setAttribute('lang', 'en-US');
  contentInput.setAttribute('spellcheck', 'true');
  contentInput.spellcheck = true;
  $('newNoteBtn').addEventListener('click', createNote);
  $('emptyNewBtn').addEventListener('click', createNote);
  $('searchInput').addEventListener('input', renderList);
  titleInput.addEventListener('input', scheduleSave);
  contentInput.addEventListener('input', scheduleSave);
  $('deleteBtn').addEventListener('click', deleteCurrentNote);
  $('exportBtn').addEventListener('click', exportCurrentNote);
  assistantToggleBtn.addEventListener('click', toggleAssistant);
  applyAllBtn.addEventListener('click', applyAllFixes);
  vocabSearchInput.addEventListener('input', renderAssistant);
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      assistantTab = btn.dataset.tab;
      renderAssistant();
    });
  });
}

init();
