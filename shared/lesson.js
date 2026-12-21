// Helper for the lesson pages. Students do not need to read or change this file.

// 1. <pre data-code-from="some-id"> shows the real code of that element,
//    so the code on the page always matches the live example.
document.querySelectorAll("[data-code-from]").forEach((pre) => {
  const source = document.getElementById(pre.dataset.codeFrom);
  const code = source.tagName === "STYLE" ? source.textContent : source.innerHTML;
  const lines = code
    .replace(/ (required|checked|disabled|selected|multiple|readonly)=""/g, " $1")
    .replace(/^\s*\n|\s+$/g, "")
    .split("\n");
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.search(/\S/)));
  pre.textContent = lines.map((l) => l.slice(indent)).join("\n");
});

// 2. Playgrounds: each <select data-target="id" data-prop="css-property">
//    changes that property and updates the code shown in <pre id="id-code">.
const controls = [...document.querySelectorAll("select[data-target]")];
function updatePlayground(id) {
  const mine = controls.filter((c) => c.dataset.target === id);
  mine.forEach((c) => document.getElementById(id).style.setProperty(c.dataset.prop, c.value));
  const css = mine.map((c) => `  ${c.dataset.prop}: ${c.value};`).join("\n");
  document.getElementById(id + "-code").textContent = `.container {\n${css}\n}`;
}
controls.forEach((c) => c.addEventListener("change", () => updatePlayground(c.dataset.target)));
new Set(controls.map((c) => c.dataset.target)).forEach(updatePlayground);

// 3. Forms: instead of leaving the page, show what would be sent to the server.
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const sent = [...new FormData(form, event.submitter)].map(
    ([name, value]) => `${name} = ${value instanceof File ? value.name || "(no file chosen)" : value || "(empty)"}`
  );
  let box = form.nextElementSibling;
  if (!box || !box.classList.contains("result")) {
    box = document.createElement("div");
    box.className = "result";
    box.setAttribute("role", "status");
    form.after(box);
  }
  box.textContent = sent.length
    ? "The server would receive:\n" + sent.join("\n")
    : "The server would receive nothing. Do your fields have a name attribute?";
});
