const gallery = find("#gallery");
const grid = find("#grid");
const filters = [...document.querySelectorAll(".filters button")];
const savedKey = "euca-saved";
const favorites = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(savedKey));
  if (Array.isArray(stored))
    photos.forEach((p) => {
      if (stored.includes(p.slug)) favorites.add(p.slug);
    });
} catch {}
let category = "",
  expanded = false,
  selected = null,
  playlist = [];
let noticeTimer;
function notify(message) {
  find("#notice").textContent = "";
  const output = gallery.open ? find("#gallery output") : find("#notice");
  output.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (output.textContent = ""), 3000);
}
async function share(url, title) {
  if (navigator.share) {
    try {
      await navigator.share({ url, title });
      return;
    } catch (e) {
      if (e.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    notify("הקישור הועתק");
  } catch {
    window.prompt("העתיקו את הקישור לשיתוף", url);
  }
}
find("#shareSite").onclick = () => share(siteURL, document.title);
const thumb = (p) => "assets/thumbs/" + p.slug + ".webp";
const projectURL = (p) => siteURL + "#project/" + p.slug;
const cards = photos.map((photo, index) => {
  const card = document.createElement("article");
  card.innerHTML =
    '<button class="open"><img loading="lazy" alt=""><span></span><svg aria-hidden="true"><use href="#arrow"/></svg></button><button class="save"><svg aria-hidden="true"><use href="#heart"/></svg></button>';
  const img = card.querySelector("img");
  img.src = thumb(photo);
  img.alt = photo.alt;
  if (photo.slug !== "pendant-pergola") {
    img.sizes = "(max-width: 1060px) 44vw, 29vw";
    img.srcset = thumb(photo) + " 480w, " + src(index) + " 1300w";
  }
  card.querySelector("span").textContent = photo.title;
  card.querySelector(".open").onclick = () => openProject(photo);
  const heart = card.querySelector(".save");
  heart.setAttribute("aria-label", "שמירת " + photo.title);
  heart.onclick = () => toggleFavorite(photo);
  grid.append(card);
  return card;
});
function matches(p) {
  if (!category) return true;
  if (category === "saved") return favorites.has(p.slug);
  return p.category === category;
}
function refresh() {
  filters.forEach((el) =>
    el.setAttribute("aria-pressed", (el.dataset.category || "") === category),
  );
  find('[data-category="saved"] span').textContent = favorites.size;
  let count = 0;
  cards.forEach((card, i) => {
    const p = photos[i];
    card.hidden = !matches(p) || (!category && !expanded && i >= 6);
    card
      .querySelector(".save")
      .setAttribute("aria-pressed", favorites.has(p.slug));
    if (!card.hidden) card.dataset.position = count++;
  });
  find("#empty").hidden = count > 0;
  find("#more").hidden = !!category || expanded || cards.length <= 6;
  if (selected)
    find("#saveProject").setAttribute(
      "aria-pressed",
      favorites.has(selected.slug),
    );
}
function toggleFavorite(p) {
  const removed = favorites.delete(p.slug);
  if (!removed) favorites.add(p.slug);
  let persistent = true;
  try {
    localStorage.setItem(savedKey, JSON.stringify([...favorites]));
  } catch {
    persistent = false;
  }
  refresh();
  if (category === "saved" && removed && !gallery.open) filters.at(-1).focus();
  notify(
    removed
      ? "הוסר מהשמורים"
      : persistent
        ? "נוסף לשמורים במכשיר הזה"
        : "נשמר עד לסגירת העמוד",
  );
}
function filterProjects(key = "") {
  category = key;
  expanded = false;
  refresh();
}
filters.forEach(
  (el) => (el.onclick = () => filterProjects(el.dataset.category)),
);
find("#more").onclick = () => {
  expanded = true;
  refresh();
  cards[6].querySelector(".open").focus();
};
find("#woodLink").onclick = () => filterProjects("pergolas");
refresh();

function openProject(photo, all = false) {
  playlist = all ? photos : photos.filter(matches);
  selected = photo;
  history.pushState({ gallery: true }, "", "#project/" + photo.slug);
  renderPhoto();
}
function renderPhoto() {
  const image = find("#photo>img");
  image.src = src(photos.indexOf(selected));
  image.alt = selected.alt;
  find("#projectTitle").textContent = selected.title;
  find("#description").textContent = selected.description || selected.alt;
  find("#saveProject").setAttribute(
    "aria-pressed",
    favorites.has(selected.slug),
  );
  find("#likeThis").href = whatsapp(
    hello +
      ". אהבתי את הפרויקט ״" +
      selected.title +
      "״ ואשמח למשהו דומה. אפשר לדבר?\n" +
      projectURL(selected),
  );
  find("#gallery output").textContent = "";
  gallery
    .querySelectorAll(".browse button")
    .forEach((b) => (b.disabled = playlist.length < 2));
  const comparison = find("#compare"),
    before = settings.before[selected.slug];
  comparison.hidden = !before;
  if (before) {
    const original = comparison.querySelector("img");
    original.src = before;
    original.alt = selected.title + " לפני העבודה";
    const range = comparison.querySelector("input");
    range.value = 50;
    range.oninput = () =>
      comparison.style.setProperty("--cut", range.value + "%");
    range.oninput();
  }
  if (!gallery.open) gallery.showModal();
  gallery.scrollTop = 0;
}
function navigate(delta) {
  selected =
    playlist[
      (playlist.indexOf(selected) + playlist.length + delta) % playlist.length
    ];
  history.replaceState(history.state, "", "#project/" + selected.slug);
  renderPhoto();
}
function fromLocation() {
  const photo = photos.find((p) => location.hash === "#project/" + p.slug);
  if (photo) {
    selected = photo;
    playlist = photos;
    renderPhoto();
  } else if (gallery.open) gallery.close();
}
window.addEventListener("hashchange", fromLocation);
fromLocation();
gallery.onclose = () => {
  if (location.hash.startsWith("#project/")) {
    if (history.state?.gallery) history.back();
    else {
      history.replaceState(null, "", "#projects");
      find("#projects").scrollIntoView();
    }
  }
  if (category === "saved" && !favorites.has(selected.slug))
    filters.at(-1).focus();
};
find("#gallery .close").onclick = () => gallery.close();
find(".browse button").onclick = () => navigate(-1);
find(".browse button:last-child").onclick = () => navigate(1);
find("#saveProject").onclick = () => toggleFavorite(selected);
find("#shareProject").onclick = () =>
  share(projectURL(selected), selected.title);
gallery.onkeydown = (e) => {
  if (e.target.tagName === "INPUT") return;
  if (["ArrowLeft", "ArrowRight"].includes(e.key))
    navigate(e.key === "ArrowLeft" ? 1 : -1);
};
swipe(find("#photo"), (d) => {
  if (find("#compare").hidden) navigate(d);
});

const film = find("#film"),
  video = film.querySelector("video");
document.querySelectorAll("[data-film]").forEach(
  (button) =>
    (button.onclick = () => {
      find("#filmName").textContent = button.textContent;
      video.src = "assets/films/" + button.dataset.film + ".mp4";
      film.showModal();
      video.play().catch(() => {
        /* Native controls allow manual playback. */
      });
    }),
);
film.querySelector("button").onclick = () => film.close();
film.onclose = () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
};
