// Small wrapper around localStorage so the rest of the app never has to
// worry about JSON parsing, missing keys, or storage errors (private
// browsing, quota exceeded, etc).

const PREFIX = 'mln:'; // "my little notes"

export function loadItem(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Could not read "${key}" from storage`, err);
    return fallback;
  }
}

export function saveItem(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Could not save "${key}" to storage`, err);
    return false;
  }
}

export function removeItem(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch (err) {
    console.warn(`Could not remove "${key}" from storage`, err);
  }
}

export function clearAllAppData() {
  try {
    const toRemove = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(PREFIX)) toRemove.push(k);
    }
    toRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch (err) {
    console.warn('Could not clear app data', err);
  }
}

export const STORAGE_KEYS = {
  NOTES: 'notes',
  CATEGORIES: 'categories',
  TRASH: 'trash',
  THEME: 'theme',
  SETTINGS: 'settings',
  DRAFT: 'editor_draft',
  SEEDED: 'seeded',
};
