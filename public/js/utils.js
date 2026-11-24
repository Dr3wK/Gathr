
export function el(id) {
  return document.getElementById(id);
}
export function showError(elementId, message) {
  const element = el(elementId);
  if (!element) return;

  element.textContent = message;
  element.hidden = !message;
}

export function normalizeUsername(username) {
  return username.trim().toLowerCase();
}
