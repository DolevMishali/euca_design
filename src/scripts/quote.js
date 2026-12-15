const services = [
  {
    id: "pergola",
    name: "פרגולה",
    caption: "בא לי קצת צל",
    image: "entrance-pergola",
    group: "pergolas",
    info: "נתכנן איפה יעמדו הקורות וכמה שמש תיכנס בין הסנדות, לפי השעות שבהן אתם יושבים בחוץ.",
  },
  {
    id: "deck",
    name: "דק ומדרגות",
    caption: "בא לי ללכת יחף",
    image: "garden-steps",
    group: "decks",
    info: "נחבר בין היציאה מהבית, הגינה ופינת הישיבה במשטח עץ שמתאים לגבהים בשטח.",
  },
  {
    id: "cladding",
    name: "חיפוי",
    caption: "בא לי להכניס קצת טבע",
    image: "balcony-cladding",
    group: "cladding",
    info: "סנדות אקליפטוס על התקרה או החזית מוסיפות מרקם של עץ גם למרפסת עירונית.",
  },
  {
    id: "fence",
    image: "pole-gate",
    group: "fences",
    name: "גדר או שער",
    caption: "בא לי קצת פרטיות",
    info: "נבחר את גובה הגדר, המרווח בין הקורות ורוחב הפתח. אם יש לכם צילום של הכניסה, שלחו אותו לעידן בוואטסאפ.",
  },
  {
    id: "roof",
    name: "קירוי",
    caption: "בא לי לשבת בחוץ",
    image: "shade-ceiling",
    group: "cladding",
    info: "ספרו לנו אם צריך הצללה או הגנה מגשם. נבדוק את המבנה הקיים ואת הכיוון שאליו המים צריכים להתנקז.",
  },
  {
    id: "custom",
    name: "משהו אחר",
    caption: "יש לי רעיון משוגע",
    info: "ספרו מה דמיינתם, גם אם אין עדיין שרטוט או מידות. נחשוב איך להתאים את הרעיון למקום ולחומרים.",
  },
];
const selection = find("#selection");
services.forEach((item) => {
  const tile = document.createElement("button");
  tile.setAttribute("aria-expanded", "false");
  tile.setAttribute("aria-controls", "selection");
  tile.className = item.id;
  tile.innerHTML =
    (item.image
      ? '<img loading="lazy" src="assets/thumbs/' +
        item.image +
        '.webp" alt="">'
      : "") +
    "<span>" +
    item.caption +
    "</span><strong>" +
    item.name +
    '</strong><svg aria-hidden="true"><use href="#arrow"/></svg>';
  tile.onclick = () => {
    const active = tile.getAttribute("aria-expanded") === "true";
    for (const other of find("#choices").children)
      other.setAttribute("aria-expanded", other === tile && !active);
    selection.hidden = active;
    if (active) {
      filterProjects();
      return;
    }
    selection.querySelector("h3").textContent = item.name;
    selection.querySelector("p").textContent = item.info;
    selection.querySelector("button").dataset.quote = item.id;
    selection.querySelector(".inquiry").href = whatsapp(
      hello + " ואשמח להתייעץ בנושא " + item.name + ". מתי נוח לך לדבר?",
    );
    selection.querySelector("[href='#projects']").textContent = item.group
      ? "לעבודות דומות ←"
      : "לכל העבודות ←";
    filterProjects(item.group);
    selection.tabIndex = -1;
    selection.focus({ preventScroll: true });
    selection.scrollIntoView({ block: "nearest" });
  };
  find("#choices").append(tile);
});

const quote = find("#quote"),
  answers = find("#answers"),
  forward = find("#forward"),
  question = find("#question"),
  handoff = find("#handoff");
let step = 0,
  data = [];
const prompts = [
  "מה בא לכם לבנות?",
  "בניין קומות או בית קרקע?",
  "גודל ויישוב",
  "זה מה שעידן יקבל",
];
const properties = ["בניין קומות", "בית קרקע", "מבנה אחר"];
const places = ["גינה", "מרפסת", "גג", "כניסה לבית", "עסק או צימר", "מקום אחר"];
function sizes() {
  return data[0] === "fence"
    ? [
        "עד 5 מטר אורך",
        "5–10 מטר אורך",
        "10–20 מטר אורך",
        "מעל 20 מטר אורך",
        "עוד לא מדדנו",
      ]
    : ["עד 10 מ״ר", "10–20 מ״ר", "20–40 מ״ר", "מעל 40 מ״ר", "עוד לא מדדנו"];
}
const roofing = ["כולל סנטף", "ללא סנטף", "אשמח להתייעץ"];
function hasRoof() {
  return ["pergola", "roof", "custom"].includes(data[0]);
}
function choices(index, options, title) {
  const group = document.createElement("fieldset");
  if (title) {
    const legend = document.createElement("legend");
    legend.textContent = title;
    group.append(legend);
  } else group.setAttribute("aria-labelledby", "question");
  for (const item of options) {
    const name = item.name || item,
      id = item.id || item;
    const label = document.createElement("label"),
      input = document.createElement("input");
    input.type = "radio";
    input.name = "answer" + index;
    input.value = id;
    input.required = index !== 4;
    input.checked = data[index] === id;
    input.onchange = () => {
      if (index === 0 && data[0] !== id) {
        data[3] = undefined;
        if (group.nextElementSibling) group.nextElementSibling.remove();
        data[0] = id;
        if (!hasRoof()) data[4] = undefined;
        else choices(4, roofing, "קירוי סנטף · לבחירה");
      }
      data[index] = id;
    };
    label.append(input, name);
    group.append(label);
  }
  answers.append(group);
}
function renderQuestion() {
  const review = step === 3;
  question.textContent = prompts[step];
  find("#stepLabel").textContent = review
    ? "סיכום הבקשה"
    : "שלב " + (step + 1) + " מתוך 3";
  find("#quote progress").value = Math.min(step + 1, 3);
  find("#back").hidden = step === 0;
  forward.hidden = review;
  forward.textContent = step === 2 ? "לבדיקת הפרטים ←" : "המשך ←";
  handoff.hidden = !review;
  answers.replaceChildren();
  if (step === 0) {
    choices(0, services);
    if (hasRoof()) choices(4, roofing, "קירוי סנטף · לבחירה");
  } else if (step === 1) {
    choices(1, properties);
    choices(2, places, "איפה בנכס עובדים?");
  } else if (step === 2) {
    choices(3, sizes(), "מה הגודל המשוער?");
    answers.insertAdjacentHTML(
      "beforeend",
      '<label for="town">באיזה יישוב?</label><input id="town" type="text" autocomplete="off" required maxlength="60" placeholder="למשל, הרצליה">',
    );
    const town = find("#town");
    town.value = data[5] || "";
    town.oninput = () => {
      data[5] = town.value.trim();
      town.setCustomValidity(/\p{L}/u.test(data[5]) ? "" : "כתבו את שם היישוב");
    };
  } else {
    const work = services.find((s) => s.id === data[0]).name;
    const draft =
      hello +
      " ואשמח לקבל הצעת מחיר.\nסוג העבודה: " +
      work +
      "\nסוג הנכס: " +
      data[1] +
      "\nמיקום העבודה: " +
      data[2] +
      "\nגודל: " +
      data[3] +
      (hasRoof() ? "\nקירוי סנטף: " + (data[4] || "טרם הוחלט") : "") +
      "\nיישוב: " +
      data[5] +
      "\nמתי נוח לך לדבר?";
    const summary = document.createElement("p");
    summary.textContent = draft;
    answers.append(summary);
    handoff.href = whatsapp(draft);
  }
  quote.scrollTop = 0;
  question.focus({ preventScroll: true });
}
document.querySelectorAll("[data-quote]").forEach(
  (button) =>
    (button.onclick = () => {
      data = [button.dataset.quote];
      step = 0;
      quote.showModal();
      renderQuestion();
    }),
);
quote.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  if (step < 3) {
    step++;
    renderQuestion();
  }
};
find("#back").onclick = () => {
  step--;
  renderQuestion();
};
find("#quote .close").onclick = () => quote.close();
quote.onclose = () => {
  data = [];
  answers.replaceChildren();
  handoff.removeAttribute("href");
};
