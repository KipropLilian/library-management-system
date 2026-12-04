// Storage helpers for the reading list. Each user has their own list; signed-out visitors use a guest list.
const GUEST_KEY = 'reading-list:guest';

export function storageKeyFor(user) {
  return user ? `reading-list:${user.id}` : GUEST_KEY;
}

function isValidBook(item) {
  return item && typeof item.id === 'number' && typeof item.title === 'string';
}

export function loadList(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isValidBook) : [];
  } catch {
    // Corrupt or unreadable data: start with an empty list instead of crashing.
    return [];
  }
}

export function saveList(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Storage may be full or disabled; the list still works for this session.
  }
}

// On login, copy any guest books into the account's list (skipping duplicates), then clear the guest list.
export function mergeGuestListIntoAccount(userId) {
  const guestItems = loadList(GUEST_KEY);
  if (guestItems.length === 0) return;

  const accountKey = storageKeyFor({ id: userId });
  const accountItems = loadList(accountKey);
  const accountIds = new Set(accountItems.map((item) => item.id));
  const newItems = guestItems.filter((item) => !accountIds.has(item.id));

  saveList(accountKey, [...accountItems, ...newItems]);
  localStorage.removeItem(GUEST_KEY);
}
