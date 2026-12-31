(() => {
  const scenes = [
    ["assets/hero-overlook.png", "Friends at sunset"],
    ["assets/hero-ballpark-v3.png", "At the ballpark"],
    ["assets/hero-museum-v4.png", "At the museum"],
  ];
  const image = document.querySelector(".photo img");
  const photoControls = document.querySelector("figcaption .buttons");
  let current = 0;
  function showPhoto(direction) {
    current = (current + direction + scenes.length) % scenes.length;
    [image.src, image.alt] = scenes[current];
    const number = (n) => String(n).padStart(2, "0");
    document.querySelector(".scene b").textContent = number(current + 1) + " / " + number(scenes.length);
    document.querySelector(".scene span").textContent = image.alt;
  }
  photoControls.hidden = false;
  photoControls.children[0].addEventListener("click", () => showPhoto(-1));
  photoControls.children[1].addEventListener("click", () => showPhoto(1));

  const track = document.querySelector(".stories");
  const cards = [...track.children];
  const controls = document.querySelector("#demos .buttons");
  const [previous, next] = controls.querySelectorAll("button");
  const counter = controls.querySelector("#count");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  function update() {
    const size = step();
    if (!size) return;
    const visible = Math.max(1, Math.round(track.clientWidth / size));
    const first = Math.min(cards.length - visible, Math.round(track.scrollLeft / size));
    const range = visible === 1 ? first + 1 : first + 1 + "–" + (first + visible);
    const text = range + " of " + cards.length;
    if (counter.textContent !== text) counter.textContent = text;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  }
  const move = (direction) =>
    track.scrollBy({ left: direction * step(), behavior: reducedMotion.matches ? "instant" : "smooth" });
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    switch (event.key) {
      case "ArrowRight":
        move(1);
        break;
      case "ArrowLeft":
        move(-1);
        break;
      case "Home":
        track.scrollLeft = 0;
        break;
      case "End":
        track.scrollLeft = track.scrollWidth;
        break;
      default:
        return;
    }
    event.preventDefault();
  });
  controls.hidden = false;
  new ResizeObserver(update).observe(track);
  update();

  const dialog = document.querySelector("#demo-player");
  if (!dialog.showModal) return;
  const video = dialog.querySelector("video");
  let trigger;
  for (const link of track.querySelectorAll(".video-link")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const title = link.closest("article").querySelector("h3").textContent;
      dialog.querySelector("h2").textContent = title;
      video.setAttribute("aria-label", title);
      video.poster = link.querySelector("img").src;
      video.src = link.href;
      dialog.showModal();
      document.body.classList.add("dialog-open");
      video.play().catch(() => {
        /* Native controls allow manual playback. */
      });
    });
  }
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    document.body.classList.remove("dialog-open");
    trigger?.focus();
  });
})();
