const STORAGE_KEY = "nhanVien";

export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  const { Password, password, ...safeUser } = user;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEY);
}