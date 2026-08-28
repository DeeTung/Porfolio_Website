const pages = [
  ["home", "index.html", "Home"],
  ["projects", "projects.html", "Projects"],
  ["experience", "experience.html", "Experience"],
  ["interests", "interests.html", "Interests"],
  ["strengths", "strengths.html", "Strengths"],
  ["books", "books.html", "Books"],
  ["certificates", "certificates.html", "Certificates"],
  ["gallery", "gallery.html", "Gallery"]
];

const currentPage = document.body.dataset.page;
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");

if (header) {
  header.className = "site-header";
  header.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <div class="container nav-shell">
      <a class="wordmark" href="index.html" aria-label="Nguyễn Đinh Tùng — Home">
        <span>Nguyễn Đinh Tùng</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span aria-hidden="true">☰</span> Menu
      </button>
      <nav class="site-nav" id="primary-navigation" aria-label="Primary navigation" data-open="false">
        <ul>
          ${pages.map(([id, href, label]) => `
            <li><a href="${href}"${currentPage === id ? ' aria-current="page"' : ""}>${label}</a></li>
          `).join("")}
        </ul>
      </nav>
    </div>`;
}

if (footer) {
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-inner">
      <p>© <span id="current-year"></span> Nguyễn Đinh Tùng. Personal content — please do not reproduce without permission.</p>
      <a class="text-link" href="index.html#contact">Contact <span aria-hidden="true">↗</span></a>
    </div>`;
}

document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

toggle?.addEventListener("click", () => {
  const isOpen = nav.dataset.open === "true";
  nav.dataset.open = String(!isOpen);
  toggle.setAttribute("aria-expanded", String(!isOpen));
  toggle.querySelector("span").textContent = isOpen ? "☰" : "✕";
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.dataset.open = "false";
    toggle?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.dataset.open === "true") {
    nav.dataset.open = "false";
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.focus();
  }
});

const dialog = document.querySelector("#gallery-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    lightboxImage.src = item.dataset.full || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.dataset.caption || image.alt;
    dialog?.showModal();
  });
});

document.querySelector(".lightbox-close")?.addEventListener("click", () => dialog?.close());

dialog?.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) dialog.close();
});

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = `https://placehold.co/900x650/16324F/FFF4E8?text=${encodeURIComponent(image.alt || "Add an image here")}`;
  });
});

const audioButtons = [...document.querySelectorAll(".audio-trigger")];
const audioStatus = document.querySelector("#audio-status");

function resetAudioButton(button) {
  button.classList.remove("is-playing");
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", `Play ${button.dataset.track}`);
}

audioButtons.forEach((button) => {
  const audio = document.querySelector(`#${button.dataset.audio}`);
  if (!audio) return;

  button.addEventListener("click", async () => {
    const wasPlaying = !audio.paused;

    audioButtons.forEach((otherButton) => {
      const otherAudio = document.querySelector(`#${otherButton.dataset.audio}`);
      if (otherAudio && otherAudio !== audio) {
        otherAudio.pause();
        otherAudio.currentTime = 0;
      }
      resetAudioButton(otherButton);
    });

    if (wasPlaying) {
      audio.pause();
      resetAudioButton(button);
      if (audioStatus) audioStatus.textContent = `Paused: ${button.dataset.track}`;
      return;
    }

    try {
      await audio.play();
      button.classList.add("is-playing");
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Pause ${button.dataset.track}`);
      if (audioStatus) audioStatus.textContent = `Now playing: ${button.dataset.track}`;
    } catch {
      if (audioStatus) audioStatus.textContent = "Playback could not start. Please try again.";
    }
  });

  audio.addEventListener("ended", () => {
    resetAudioButton(button);
    if (audioStatus) audioStatus.textContent = `Finished: ${button.dataset.track}`;
  });
});
