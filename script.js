/* Diary data: [day, date, title] */
const diaryEntries = [
  [1, "22 Jun", "Introduction"], [2, "23 Jun", "EKF review"], [3, "24 Jun", "Dataset analysis"],
  [4, "25 Jun", "Dead reckoning"], [5, "29 Jun", "Data pipeline"], [6, "30 Jun", "Data splits"],
  [7, "01 Jul", "RNN models"], [8, "02 Jul", "Attention models"], [9, "03 Jul", "State-space models"],
  [10, "06 Jul", "Training"], [11, "07 Jul", "Bidirectional models"], [12, "08 Jul", "Attention benchmark"],
  [13, "09 Jul", "SSM benchmark"], [14, "10 Jul", "Performance analysis"], [15, "13 Jul", "Backend API"],
  [16, "14 Jul", "API integration"], [17, "15 Jul", "Dashboard"], [18, "16 Jul", "Dashboard features"],
  [19, "17 Jul", "Dataset validation"], [20, "20 Jul", "Containerisation"], [21, "21 Jul", "Deployment"],
  [22, "22 Jul", "Testing"], [23, "23 Jul", "Project wrap-up"]
];

const fileDates = ["2026-06-22", "2026-06-23", "2026-06-24", "2026-06-25", "2026-06-29", "2026-06-30", "2026-07-01", "2026-07-02", "2026-07-03", "2026-07-06", "2026-07-07", "2026-07-08", "2026-07-09", "2026-07-10", "2026-07-13", "2026-07-14", "2026-07-15", "2026-07-16", "2026-07-17", "2026-07-20", "2026-07-21", "2026-07-22", "2026-07-23"];

const pad = (n) => String(n).padStart(2, "0");
const pdfFor = (index) => `daily-diary/day-${pad(diaryEntries[index][0])}-${fileDates[index]}.pdf`;

(() => {
  const grid = document.getElementById("day-grid");
  const dialog = document.getElementById("diary-preview");
  const frame = document.getElementById("diary-preview-frame");
  const title = document.getElementById("diary-preview-title");
  const openLink = document.getElementById("diary-preview-link");
  const prevBtn = document.getElementById("preview-prev");
  const nextBtn = document.getElementById("preview-next");
  const closeBtn = dialog.querySelector(".preview-close");
  const countEl = document.getElementById("diary-count");

  const total = diaryEntries.length;
  let current = 0; // zero-based index
  const viewed = new Set();
  try {
    JSON.parse(sessionStorage.getItem("tr103-viewed") || "[]").forEach((i) => viewed.add(i));
  } catch (_) {}

  if (countEl) countEl.textContent = total;

  /* Build day cards */
  grid.innerHTML = diaryEntries.map(([day, date, name], i) => `
    <li>
      <button type="button" class="day-card${viewed.has(i) ? " viewed" : ""}" data-index="${i}" aria-label="Open Day ${day}: ${name}">
        <span class="top"><span class="num">${pad(day)}</span><span class="date">${date}</span></span>
        <span class="name">${name}<span class="arrow" aria-hidden="true">→</span></span>
      </button>
    </li>`).join("");

  function show(i) {
    current = Math.min(Math.max(i, 0), total - 1);
    const [day, , name] = diaryEntries[current];
    const src = pdfFor(current);
    title.textContent = `Day ${pad(day)} · ${name}`;
    frame.src = `${src}#view=FitH`;
    openLink.href = src;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    viewed.add(current);
    grid.querySelector(`[data-index="${current}"]`)?.classList.add("viewed");
    try { sessionStorage.setItem("tr103-viewed", JSON.stringify([...viewed])); } catch (_) {}
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".day-card");
    if (!card) return;
    show(Number(card.dataset.index));
    dialog.showModal();
  });

  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { frame.removeAttribute("src"); });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* Mobile menu */
  const menuBtn = document.querySelector(".menu-button");
  const nav = document.getElementById("site-nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* Active nav link on scroll */
  const links = [...nav.querySelectorAll("a")];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = ["home", "project", "report", "presentation", "certificate"]
    .map((id) => document.getElementById(id)).filter(Boolean);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id === "home" ? "daily-diary" : entry.target.id;
      links.forEach((a) => a.classList.remove("active"));
      map.get(id)?.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));

  /* Load the live dashboard only on request (free hosts are slow to wake) */
  const previewBtn = document.getElementById("load-preview");
  const media = document.getElementById("project-media");
  previewBtn?.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = "https://ins-gps-fusion-dashboard.onrender.com/";
    f.title = "Live INS/GPS Sensor Fusion dashboard";
    media.replaceChildren(f);
    previewBtn.remove();
  });
})();
