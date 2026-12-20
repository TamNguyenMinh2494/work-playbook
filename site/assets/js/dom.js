export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) =>
  root.querySelectorAll(selector);

const ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);
}
