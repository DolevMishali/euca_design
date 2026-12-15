const photos = [
  {
    slug: "balcony-cladding",
    title: "חיפוי מרפסת בסנדות",
    category: "cladding",
    alt: "סנדות אקליפטוס על חזית ותקרה מעל פינת אוכל במרפסת",
  },
  {
    slug: "entrance-pergola",
    title: "פרגולה בכניסה לספא בקיסריה",
    category: "pergolas",
    alt: "קורות אקליפטוס עגולות תומכות בגג הכניסה",
  },
  {
    slug: "garden-deck",
    title: "דק בגינה",
    category: "decks",
    alt: "דק ארוך בין עצי הגינה לגדר חיה",
  },
  {
    slug: "pendant-pergola",
    title: "פינת ישיבה בתל אביב",
    category: "pergolas",
    alt: "פרגולת אקליפטוס עם מנורות קלועות מעל פינת ישיבה",
  },
  {
    slug: "garden-pergola",
    title: "פרגולה בחצר",
    category: "pergolas",
    alt: "קירוי עץ מעל דלפק בגינה",
  },
  {
    slug: "shade-ceiling",
    title: "קירוי בסנדות",
    category: "cladding",
    alt: "אור שמש עובר דרך סנדות מעל מאוורר תקרה",
  },
  {
    slug: "timber-stairs",
    title: "מדרגות עץ",
    category: "decks",
    alt: "מדרגות עץ רחבות לצד מעקה מתכת",
  },
  {
    slug: "garden-steps",
    title: "דק מדורג",
    category: "decks",
    alt: "מדרגות נמוכות מחברות דק עם שביל עץ בדשא",
  },
  {
    slug: "courtyard-deck",
    title: "רחבת עץ",
    category: "decks",
    alt: "רחבת דק מוארת בשרשרת נורות",
  },
  {
    slug: "outdoor-kitchen",
    title: "הצללה למטבח חוץ",
    category: "pergolas",
    alt: "פרגולת סנדות מעל מטבח חוץ בחצר מרוצפת",
  },
  {
    slug: "terrace-pergola",
    title: "פרגולה מול הנוף",
    category: "pergolas",
    alt: "פרגולה מעל פינת ישיבה במרפסת פתוחה לנוף",
  },
];
const find = (s) => document.querySelector(s);
const src = (i) => "assets/projects/" + photos[i].slug + ".webp";
const dialog = find("#gallery"),
  cover = find("#cover"),
  menu = find("#menu");
let slide = 0,
  current = 0;
function rotate(step) {
  slide = (slide + step + 5) % 5;
  const previous = cover.cloneNode();
  previous.removeAttribute("id");
  previous.className = "previous";
  previous.alt = "";
  cover.after(previous);
  cover.src = src(slide);
  cover
    .decode()
    .catch(() => {})
    .then(() => {
      if (reduced()) return previous.remove();
      previous
        .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700 })
        .finished.then(() => previous.remove());
    });
  cover.alt = find("#caption").textContent = photos[slide].title;
  find(".controls span").textContent = "0" + (slide + 1);
  find("i").style.setProperty("--progress", (slide + 1) * 20 + "%");
}
find(".controls button").onclick = () => manualPhoto(1);
find(".controls button+button").onclick = () => manualPhoto(-1);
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
  img.alt = photos[photo].alt;
  find("#gallery span").textContent = photos[photo].title;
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
let visible = photos.map((_, i) => i);
photos.forEach(({ title, alt }, i) => {
  const card = document.createElement("button");
  card.innerHTML =
    '<img loading="lazy" alt="' +
    alt +
    '" src="' +
    src(i) +
    '"><span>←</span>' +
    title;
  card.hidden = i >= 6;
  card.onclick = () => show(visible.indexOf(i));
  find("#grid").append(card);
});
const filters = document.querySelectorAll(".filters button");
const cards = Array.from(document.querySelectorAll("#grid button"));
filters.forEach(
  (button) =>
    (button.onclick = () => {
      const category = button.dataset.category;
      filters.forEach((item) =>
        item.setAttribute("aria-pressed", item === button),
      );
      visible = cards
        .map((_, i) => i)
        .filter((i) => !category || photos[i].category === category);
      cards.forEach(
        (card, i) =>
          (card.hidden = !visible.includes(i) || (!category && i >= 6)),
      );
      find("#more").hidden = Boolean(category);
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
swipe(find("#home"), manualPhoto);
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

const steps = [
  [
    "אומרים שלום",
    "מתקשרים לעידן או שולחים הודעה בוואטסאפ. הוא ממש חמוד, מבטיחים.",
  ],
  [
    "יורדים לפרטים",
    "מה תרצו לבנות, איפה ובאיזה גודל? עידן ישאל גם על החומרים. עוד לא החלטתם? בשביל זה בדיוק מדברים.",
  ],
  [
    "נפגשים בשטח",
    "אם צריך, עידן קופץ אליכם, לוקח מידות ובודק איפה השמש תופסת אתכם בדיוק בשעה של הקפה.",
  ],
  [
    "מקבלים הצעת מחיר",
    "עידן שולח הצעה מסודרת עם פירוט העבודה, החומרים והמחיר. הכול ברור, בלי משחקים.",
  ],
  [
    "מפשילים שרוולים",
    "סגרנו? קובעים מועד ועידן והצוות מגיעים עם העץ והכלים. עכשיו תורכם להישען אחורה ולראות איך הרעיון מקבל צורה.",
  ],
  [
    "אתם בעננים",
    "עידן מסיים עייף ומרוצה, ואתם כבר מתכננים את מי להזמין ראשון. רק רגע, אולי קודם קפה בשקט בפינה החדשה?",
  ],
];
const media = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => media.matches || find("#motion").checked;
function autoplay(region, button, label, delay, advance) {
  let timer,
    visible = false,
    paused = reduced();
  function sync() {
    clearInterval(timer);
    button.classList.toggle("paused", paused);
    button.setAttribute("aria-label", (paused ? "הפעלת " : "השהיית ") + label);
    if (
      visible &&
      !paused &&
      !document.hidden &&
      !document.querySelector("dialog[open]")
    )
      timer = setInterval(advance, delay);
  }
  function pause() {
    paused = true;
    sync();
  }
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(region);
  document.addEventListener("visibilitychange", sync);
  document.querySelectorAll("dialog").forEach((el) =>
    new MutationObserver(sync).observe(el, {
      attributes: true,
      attributeFilter: ["open"],
    }),
  );
  media.addEventListener("change", () => {
    if (reduced()) pause();
  });
  find("#motion").addEventListener("change", () => {
    if (reduced()) pause();
  });
  sync();
  return pause;
}
const pausePhotos = autoplay(
  find("#home"),
  find("#heroPlay"),
  "התמונות",
  3000,
  () => rotate(1),
);
function manualPhoto(d) {
  pausePhotos();
  rotate(d);
}
let stage = 0;
const markers = steps.map(([title], i) => {
  const button = document.createElement("button");
  button.setAttribute("aria-label", title);
  button.onclick = () => selectStep(i);
  find("#track").append(button);
  return button;
});
const pauseSteps = autoplay(
  find("#story"),
  find("#stepPlay"),
  "השלבים",
  9000,
  () => renderStep(stage + 1),
);
function renderStep(index) {
  stage = (index + steps.length) % steps.length;
  markers.forEach((button, i) =>
    button.setAttribute("aria-current", i === stage ? "step" : "false"),
  );
  find("#count").textContent = "שלב " + (stage + 1) + " מתוך " + steps.length;
  find("#story h3").textContent = steps[stage][0];
  find("#story p").textContent = steps[stage][1];
  if (!reduced())
    find("#story").animate(
      [
        { opacity: 0, transform: "translateY(6px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 480 },
    );
}
function selectStep(index) {
  pauseSteps();
  find("#story").setAttribute("aria-live", "polite");
  renderStep(index);
}
find("#stepPlay").addEventListener("click", () =>
  find("#story").removeAttribute("aria-live"),
);
find("#prev").onclick = () => selectStep(stage - 1);
find("#next").onclick = () => selectStep(stage + 1);
swipe(find("#story"), (d) => selectStep(stage + d));
renderStep(0);
document.querySelectorAll(".inquiry").forEach((link) => {
  const service = link.closest("details").querySelector("summary").textContent;
  link.href =
    "https://wa.me/972526503453?text=" +
    encodeURIComponent(
      "היי עידן, הגעתי דרך האתר של EUCA ואשמח להתייעץ איתך בנושא " +
        service +
        ". מתי נוח לך לדבר?",
    );
});
