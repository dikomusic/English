const STORAGE_KEY = 'unlocked-magazine-keys-v2';
const LEGACY_KEY = 'unlocked-keys';

export function getUnlockedKeys() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? [...new Set(parsed)] : [];
  } catch {
    return [];
  }
}

export function isKeyUnlocked(unitId) {
  return getUnlockedKeys().includes(unitId);
}

export function unlockKey(unitId) {
  const updated = [...new Set([...getUnlockedKeys(), unitId])];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota / private mode errors
  }
  window.dispatchEvent(new CustomEvent('keyschange', { detail: { keys: updated, unlockedId: unitId } }));
  return updated;
}

export function resetKeys() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Ignore
  }
  window.dispatchEvent(new CustomEvent('keyschange', { detail: { keys: [], unlockedId: null } }));
}
