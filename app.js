const photos = [
  [0, "חיפוי מרפסת בסנדות"],
  [7, "פרגולה מול הנוף"],
  [9, "דק בגינה"],
  [10, "פרגולה בחצר"],
  [1, "קירוי בסנדות"],
  [6, "מדרגות עץ"],
  [8, "דק מדורג"],
  [4, "רחבת עץ"],
  [3, "הצללה למטבח חוץ"],
  [5, "פרגולה בכניסה"],
];
const find = (s) => document.querySelector(s);
const src = (i) => "assets/" + photos[i][0] + ".webp";
const dialog = find("#gallery"),
  cover = find("#cover"),
  menu = find("#menu");
let slide = 0,
  current = 0;
function rotate(step) {
  slide = (slide + step + 5) % 5;
  cover.src = src(slide);
  cover.alt = find("#caption").textContent = photos[slide][1];
  find(".controls span").textContent = "0" + (slide + 1);
  find("i").style.setProperty("--progress", (slide + 1) * 20 + "%");
}
find(".controls button").onclick = () => rotate(1);
find(".controls button+button").onclick = () => rotate(-1);
function toggle(open) {
  find("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(menu.getAttribute("aria-expanded") === "false");
find("nav").onclick = () => toggle(false);
function show(index) {
  current = (index + visible.length) % visible.length;
  const photo = visible[current];
  const img = find("#gallery img");
  img.src = src(photo);
  img.alt = descriptions[photo];
  find("#gallery span").textContent = photos[photo][1];
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
}
dialog.onclose = () => (document.body.style.overflow = "");
find("#gallery button").onclick = () => dialog.close();
find("#gallery div button").onclick = () => show(current - 1);
find("#gallery button:last-child").onclick = () => show(current + 1);
document.onkeydown = (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggle(false);
    menu.focus();
  }
  if (dialog.open && ["ArrowLeft", "ArrowRight"].includes(e.key))
    show(current + (e.key === "ArrowLeft" ? 1 : -1));
};
const descriptions = [
  "סנדות אקליפטוס על חזית ותקרה מעל פינת אוכל במרפסת",
  "פרגולה מעל פינת ישיבה במרפסת פתוחה לנוף",
  "דק ארוך בין עצי הגינה לגדר חיה",
  "קירוי עץ מעל דלפק בגינה",
  "אור שמש עובר דרך סנדות מעל מאוורר תקרה",
  "מדרגות עץ רחבות לצד מעקה מתכת",
  "מדרגות נמוכות מחברות דק עם שביל עץ בדשא",
  "רחבת דק מוארת בשרשרת נורות",
  "פרגולת סנדות מעל מטבח חוץ בחצר מרוצפת",
  "קורות אקליפטוס עגולות תומכות בגג הכניסה",
];
const categories = [3, 1, 2, 1, 3, 2, 2, 2, 1, 1];
let visible = photos.map((_, i) => i);
photos.forEach(([, title], i) => {
  const card = document.createElement("button");
  card.innerHTML =
    '<img loading="lazy" alt="' +
    descriptions[i] +
    '" src="' +
    src(i) +
    '"><span>↖</span>' +
    title;
  card.hidden = i >= 6;
  card.onclick = () => show(visible.indexOf(i));
  find("#grid").append(card);
});
const filters = document.querySelectorAll(".filters button");
const cards = Array.from(document.querySelectorAll("#grid button"));
filters.forEach(
  (button, category) =>
    (button.onclick = () => {
      filters.forEach((item) =>
        item.setAttribute("aria-pressed", item === button),
      );
      visible = cards
        .map((_, i) => i)
        .filter((i) => !category || categories[i] === category);
      cards.forEach(
        (card, i) =>
          (card.hidden = !visible.includes(i) || (!category && i >= 6)),
      );
      find("#more").hidden = category !== 0;
    }),
);
find("#more").onclick = (e) => {
  document
    .querySelectorAll("#grid button")
    .forEach((card) => (card.hidden = false));
  e.currentTarget.hidden = true;
  cards[6].focus();
};
function swipe(el, move) {
  let x, y;
  el.addEventListener("touchstart", (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  });
  el.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y)
    )
      move(dx < 0 ? 1 : -1);
  });
}
swipe(find("#home"), rotate);
swipe(dialog, (d) => show(current + d));

const preferences = find("#preferences");
find("#access").onclick = find("#statement").onclick = () => {
  toggle(false);
  preferences.showModal();
};
find("#preferences button").onclick = () => preferences.close();
preferences.querySelectorAll("input").forEach((input) => {
  const key = "euca-" + input.id;
  const apply = () =>
    document.documentElement.classList.toggle(input.id, input.checked);
  try {
    input.checked = localStorage.getItem(key) === "true";
  } catch {}
  apply();
  input.onchange = () => {
    apply();
    try {
      localStorage.setItem(key, input.checked);
    } catch {}
  };
});
find("header").addEventListener("focusout", (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) toggle(false);
});
