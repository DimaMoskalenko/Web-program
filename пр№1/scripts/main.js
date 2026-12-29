const studentName = "Москаленко Дмитро";
const group = "ін-41\\2";
const emoji = "⚡";
function generatePageId() {
  return "PR1-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}
function helloConsole(id) {
  console.log(`${emoji} ${studentName} (${group}) — ${id}`);
}
document.addEventListener("DOMContentLoaded", () => {
  const id = generatePageId();
  const badge = document.getElementById("pageIdBadge");
  if (badge) badge.textContent = `PageID: ${id}`;
  try { localStorage.setItem("lab1.pageId", id); } catch (_) {}
  helloConsole(id);
});
