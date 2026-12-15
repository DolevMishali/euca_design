const photos = [
  {
    slug: "balcony-cladding",
    title: "חיפוי מרפסת בסנדות",
    category: "cladding",
    alt: "סנדות אקליפטוס על חזית ותקרה מעל פינת אוכל במרפסת",
    description:
      "סנדות אקליפטוס עוטפות את חזית המרפסת וממשיכות אל התקרה מעל שולחן האוכל.",
  },
  {
    slug: "entrance-pergola",
    title: "פרגולה בכניסה לספא בקיסריה",
    category: "pergolas",
    alt: "קורות אקליפטוס עגולות תומכות בגג הכניסה",
    description:
      "עמודי אקליפטוס עגולים וקירוי סנדות מסמנים את הכניסה לספא מעל מעקה הזכוכית.",
  },
  {
    slug: "garden-deck",
    title: "דק בגינה",
    category: "decks",
    alt: "דק ארוך בין עצי הגינה לגדר חיה",
    description: "לוחות עץ לאורך הגינה מחברים את פתח הבית עם השביל שבין העצים.",
  },
  {
    slug: "pendant-pergola",
    title: "פינת ישיבה בתל אביב",
    category: "pergolas",
    alt: "פרגולת אקליפטוס עם מנורות קלועות מעל פינת ישיבה",
    description:
      "מנורות קלועות תלויות בין קורות האקליפטוס ומאירות את הספה ואת שולחנות העץ.",
  },
  {
    slug: "sunset-bar",
    title: "פרגולה מעל הבר",
    category: "pergolas",
    alt: "קורות עץ מעל בר חיצוני בשקיעה",
    description: "קירוי פתוח מעל דלפק ישיבה ארוך משאיר את הנוף פתוח לשקיעה.",
  },
  {
    slug: "pole-gate",
    title: "שער סנדות",
    category: "fences",
    alt: "שער עץ עם צירים שחורים בתוך גדר סנדות",
    description:
      "סנדות אנכיות ממשיכות מהגדר אל השער ויוצרות קו אחיד לאורך הכניסה.",
  },
  {
    slug: "deck-canopy",
    title: "פינת צל על הדק",
    category: "pergolas",
    alt: "פרגולה מעל דק מוגבה ליד עצים",
    description: "שתי מדרגות מובילות למשטח עץ מוצל בין הבית לעצים.",
  },
  {
    slug: "garden-pergola",
    title: "פרגולה בחצר",
    category: "pergolas",
    alt: "קירוי עץ מעל דלפק בגינה",
    description:
      "קורות עץ פתוחות מעל הדלפק משאירות מקום לצמחייה ולאור בין הסנדות.",
  },
  {
    slug: "shade-ceiling",
    title: "קירוי בסנדות",
    category: "cladding",
    alt: "אור שמש עובר דרך סנדות מעל מאוורר תקרה",
    description:
      "מרווחים צרים בין הסנדות מכניסים פסי אור לתקרה שמעל פינת הישיבה.",
  },
  {
    slug: "timber-stairs",
    title: "מדרגות עץ",
    category: "decks",
    alt: "מדרגות עץ רחבות לצד מעקה מתכת",
    description: "מדרגות עץ רחבות מלוות את העלייה מהחצר אל הרחבה העליונה.",
  },
  {
    slug: "garden-steps",
    title: "דק מדורג",
    category: "decks",
    alt: "מדרגות נמוכות מחברות דק עם שביל עץ בדשא",
    description: "שתי מדרגות עץ מחברות את הדק עם השביל שעובר לצד הדשא.",
  },
  {
    slug: "courtyard-deck",
    title: "רחבת עץ",
    category: "decks",
    alt: "רחבת דק מוארת בשרשרת נורות",
    description: "דק עץ התחום בגדר יוצר פינה לאירוח מתחת לשרשרת האורות.",
  },
  {
    slug: "outdoor-kitchen",
    title: "הצללה למטבח חוץ",
    category: "pergolas",
    alt: "פרגולת סנדות מעל מטבח חוץ בחצר מרוצפת",
    description: "עמודים עגולים נושאים את קירוי הסנדות מעל משטח העבודה והגריל.",
  },
  {
    slug: "terrace-pergola",
    title: "פרגולה מול הנוף",
    category: "pergolas",
    alt: "פרגולה מעל פינת ישיבה במרפסת פתוחה לנוף",
    description:
      "פרגולת עץ פתוחה לכיוון הנוף, עם סנדות מעל פינת הישיבה במרפסת.",
  },
];
const find = (s) => document.querySelector(s);
const src = (i) => "assets/projects/" + photos[i].slug + ".webp";
const cover = find("#cover"),
  menu = find("#menu");
let slide = 0;
function rotate(step) {
  slide = (slide + step + 5) % 5;
  const previous = cover.cloneNode();
  previous.removeAttribute("id");
  previous.className = "previous";
  previous.alt = "";
  cover.after(previous);
  cover.removeAttribute("srcset");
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

const whatsapp = (text) =>
  "https://wa.me/972526503453?text=" + encodeURIComponent(text);
const siteURL = new URL("./", location.href).href;
const hello = "היי עידן, הגעתי דרך האתר של EUCA";
find("#partnerLink").href = whatsapp(
  hello +
    " ואשמח לדבר על שיתוף פעולה מקצועי. מתי נוח לך לעבור יחד על התוכניות?",
);
const header = find("header");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) toggle(false);
});
const dock = find("#dock"),
  wood = find("#wood figure"),
  contact = find("#contact");
function updateScroll() {
  const top = scrollY > 50;
  if (header.classList.contains("compact") !== top)
    header.classList.toggle("compact", top);
  dock.hidden = !(
    find("#home").getBoundingClientRect().bottom <= 80 &&
    contact.getBoundingClientRect().top > innerHeight
  );
  const offset = wood.getBoundingClientRect().top - innerHeight / 2;
  if (Math.abs(offset) < innerHeight * 1.5)
    wood.style.setProperty(
      "--shift",
      reduced() ? "0px" : Math.max(-22, Math.min(22, offset * 0.055)) + "px",
    );
}
let scheduled = false;
function onScroll() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    updateScroll();
    scheduled = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
new ResizeObserver(onScroll).observe(document.body);
updateScroll();
const reveal = new IntersectionObserver((entries) =>
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    reveal.unobserve(target);
    if (!reduced())
      target.animate(
        [
          { opacity: 0.55, transform: "translateY(15px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 550, easing: "ease-out" },
      );
  }),
);
document
  .querySelectorAll("section:not(#home) h2,.profile")
  .forEach((el) => reveal.observe(el));

if (settings.reviews.length) {
  const section = find("#reviews");
  section.hidden = false;
  let index = 0;
  function display(delta) {
    index = (index + delta + settings.reviews.length) % settings.reviews.length;
    const { text, credit, slug } = settings.reviews[index];
    const project = photos.find((p) => p.slug === slug);
    section.querySelector("blockquote").textContent = "״" + text + "״";
    section.querySelector("figcaption").textContent = credit;
    const image = section.querySelector("img");
    image.hidden = !project;
    if (project) {
      image.src = "assets/thumbs/" + project.slug + ".webp";
      image.alt = project.alt;
    }
    section.querySelector("span").textContent =
      index + 1 + " מתוך " + settings.reviews.length;
  }
  section.querySelector(".actions").hidden = settings.reviews.length < 2;
  section.querySelector("button").onclick = () => display(-1);
  section.querySelector("button:last-child").onclick = () => display(1);
  display(0);
}
