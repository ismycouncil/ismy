const find = (s) => document.querySelector(s);
const nav = find("nav"),
  menu = find("#menu"),
  dialog = find("dialog"),
  input = find("input");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close ×" : "Menu ☰";
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
function search() {
  const words = input.value.toLowerCase().trim().split(/\s+/);
  const results = find("#results");
  results.replaceChildren();
  for (const [url, title, body] of pages) {
    if (!words.every((w) => (title.toLowerCase() + " " + body).includes(w)))
      continue;
    const a = document.createElement("a");
    a.href = url;
    a.textContent = title;
    results.append(a);
  }
  if (!results.children.length)
    results.textContent = "No results. Try “student”, “seminar” or “awards”.";
}
find("#search").onclick = () => {
  toggle(false);
  dialog.showModal();
  input.focus();
  search();
};
find("#close").onclick = () => dialog.close();
input.oninput = search;
const category = find("#category");
if (category) {
  const update = () => {
    find("#request").href =
      "mailto:ismycouncil@gmail.com?subject=" +
      encodeURIComponent(category.value + " membership enquiry") +
      "&body=" +
      encodeURIComponent(
        "Dear ISMy Secretary,\n\nCould you please send me the application instructions for " +
          category.value.toLowerCase() +
          " membership?\n\nThank you.",
      );
  };
  category.onchange = update;
  update();
}
const canvas = find("canvas");
if (canvas) {
  // Orthographic projection of a mixture of three Gaussian kernels.
  const ctx = canvas.getContext("2d");
  canvas.width = 2000;
  canvas.height = 1200;
  ctx.scale(2, 2);
  function point(u, v) {
    const g = (a, b, c, d) =>
      Math.exp(-(((u - a) / c) ** 2 + ((v - b) / d) ** 2));
    const z =
      258 * g(0.58, 0.45, 0.16, 0.26) +
      128 * g(0.82, 0.7, 0.14, 0.22) +
      80 * g(0.32, 0.29, 0.135, 0.24);
    return [u * 1060 + (v - 0.5) * 310 - 10, 272 + v * 265 - u * 78 - z, z];
  }
  function line(x, y, X, Y, color, w = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.stroke();
  }
  for (let j = 0; j <= 10; j++) {
    let [x, y] = point(j / 10, 0),
      [X, Y] = point(j / 10, 1);
    line(x, y, X, Y, "#89d9f32e");
    [x, y] = point(0, j / 10);
    [X, Y] = point(1, j / 10);
    line(x, y, X, Y, "#89d9f32e");
  }
  for (let j = 0; j <= 94; j++) {
    const v = j / 94;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      let [x, y] = point(i / 240, v);
      ctx.lineTo(x, y);
    }
    ctx.lineWidth = j % 5 === 0 ? 1.35 : 0.75;
    ctx.strokeStyle =
      "hsla(" +
      (177 + v * 30) +
      ",90%," +
      (68 - v * 13) +
      "%," +
      (0.38 + 0.46 * Math.sin(v * 3.14)) +
      ")";
    ctx.stroke();
    for (let i = 0; i <= 108; i++) {
      let [x, y, z] = point(i / 108, v);
      ctx.fillStyle = j % 5 === 0 ? "#b0fff7" : "#57eaecc0";
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + z / 330, 0, 7);
      ctx.fill();
    }
  }
  for (const [u, v, h] of [
    [0.34, 0.31, 57],
    [0.48, 0.48, 90],
    [0.58, 0.45, 29],
    [0.73, 0.38, 97],
    [0.78, 0.74, 60],
    [0.56, 0.85, 100],
    [0.92, 0.52, 73],
  ]) {
    let [x, y] = point(u, v);
    line(x, y - h, x, y, "#ffda83aa");
    ctx.fillStyle = "#ffda83";
    ctx.beginPath();
    ctx.arc(x, y - h, 4.1, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#ffd97965";
    ctx.beginPath();
    ctx.arc(x, y - h, 9, 0, 7);
    ctx.stroke();
  }
}
dialog.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    e.preventDefault();
    dialog.close();
  }
});
