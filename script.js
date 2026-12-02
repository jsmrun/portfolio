const PROJECTS = [
  {
    counter: "PROJECT 01 / 04",
    title: "CompostSync",
    subtitle: "SMART DUAL-BIN AEROBIC–ANAEROBIC COMPOSTING SYSTEM",
    image: "assets/project-compost-thesis.jpg",
    imageAlt: "Smart Dual-Bin Aerobic-Anaerobic Composting System thesis manuscript",
    overview:
      "A capstone project featuring a dual-bin system that composts organic waste aerobically in one bin and anaerobically in the other, producing fertilizer and biogas. Through a microcontroller and a sensor network, it monitors temperature, moisture, pH, and gas levels in real time.",
    role: "Design and Documentation",
    timeline: "Aug 2025 - Nov 2026",
    status: "Completed",
    features: [
      "Aerobic bin with automated tumbling for aeration and mixing",
      "Airtight anaerobic bin with biogas collection and filtration",
      "Real-time sensing: temperature, moisture, pH, methane, ammonia",
      "Documented in a full thesis manuscript"
    ],
    stack: ["Microcontroller", "Sensors", "Embedded C++"],
    link: "",
    linkLabel: ""
  },
  {
    counter: "PROJECT 02 / 04",
    title: "Peranoid",
    subtitle: "CROSS-PLATFORM PERSONAL FINANCE & EXPENSE TRACKER",
    image: "assets/project-peranoid.png",
    imageAlt: "Peranoid personal finance dashboard",
    overview:
      "A mobile-first personal finance and expense tracker deployed to the web and native Android. It pairs offline-capable local storage with Supabase authentication and cloud sync and was built with an AI-assisted development workflow.",
    role: "Developer",
    timeline: "Oct 2026",
    status: "Deployed (Private)",
    features: [
      "Hybrid storage: offline access plus Supabase cloud sync",
      "Row-Level Security and custom PostgreSQL RPC triggers",
      "Daily spend pace, balance privacy masking, and cross-filtering",
      "Thermal POS-style receipt generation"
    ],
    stack: ["JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Capacitor"],
    link: "",
    linkLabel: ""
  },
  {
    counter: "PROJECT 03 / 04",
    title: "DueNow",
    subtitle: "STUDENT COURSEWORK & TASK ORGANIZER",
    image: "assets/project-duenow.jpg",
    imageAlt: "DueNow coursework tracker dashboard",
    overview:
      "A cloud-hosted academic task and coursework organizer built with Python and Streamlit. It tracks courses, tasks, and deadlines, and saves its data by syncing local state files to a private GitHub repository through REST API calls.",
    role: "Developer",
    timeline: "Oct 2026",
    status: "Deployed (Private)",
    features: [
      "Six-tab dashboard with task prioritization and overdue separation",
      "Real-time course metrics and productivity streak tracking",
      "Automated three-day trash cleanup and multi-format date parsing",
      "Data persistence through GitHub REST API sync"
    ],
    stack: ["Python", "Streamlit", "Git"],
    link: "",
    linkLabel: ""
  },
  {
    counter: "PROJECT 04 / 04",
    title: "RoverCraft Tech",
    subtitle: "FIVE-PAGE MOBILE APP WIREFRAME & FIGMA PROTOTYPE",
    image: "assets/project-rovercraft.png",
    imageAlt: "RoverCraft Tech Figma wireframes and prototype screens",
    overview:
      "A five-page mobile app wireframe and Figma prototype for RoverCraft Tech, made for students, educators, and tech enthusiasts to explore product models, learn about STEM, and send inquiries.",
    role: "UI/UX Design",
    timeline: "May 2025",
    status: "Completed",
    features: [
      "Homepage that showcases the product models",
      "Product catalog with brief descriptions and prices",
      "Product details page with an add-to-bag option",
      "About Us page, and a contact page with form and inquiries"
    ],
    stack: ["Figma", "Wireframing", "Prototyping", "UI Design"],
    link: "https://www.figma.com/proto/FnSsIhZOqXiRHvLSh2Hdw1?node-id=0-1&t=hTyNUlgg3LKW7phx-6",
    linkLabel: "OPEN IN FIGMA ↗"
  }
];

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 140;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
      });
    }
  });
});

// Project Category Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Project Case Study Modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalExternalBtn = document.getElementById("modalExternalBtn");
let currentProjectIndex = 0;

function renderProjectModal(index) {
  currentProjectIndex = (index + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[currentProjectIndex];

  document.getElementById("modalCounter").textContent = p.counter;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSubtitle").textContent = p.subtitle;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.imageAlt;
  document.getElementById("modalOverview").textContent = p.overview;
  document.getElementById("modalRole").textContent = p.role;
  document.getElementById("modalTimeline").textContent = p.timeline;
  document.getElementById("modalStatus").textContent = p.status;

  const featuresList = document.getElementById("modalFeatures");
  featuresList.innerHTML = "";
  p.features.forEach((feat) => {
    const li = document.createElement("li");
    li.textContent = feat;
    featuresList.appendChild(li);
  });

  const stackWrap = document.getElementById("modalStack");
  stackWrap.innerHTML = "";
  p.stack.forEach((tech) => {
    const span = document.createElement("span");
    span.textContent = tech;
    stackWrap.appendChild(span);
  });

  if (p.link) {
    modalExternalBtn.href = p.link;
    modalExternalBtn.textContent = p.linkLabel || "OPEN PROJECT ↗";
    modalExternalBtn.hidden = false;
  } else {
    modalExternalBtn.hidden = true;
  }
}

function openModal(index) {
  renderProjectModal(index);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const idx = Number(card.dataset.project || 0);
    openModal(idx);
  });
});

modalClose.addEventListener("click", closeModal);
modalPrevBtn.addEventListener("click", () => {
  renderProjectModal(currentProjectIndex - 1);
});
modalNextBtn.addEventListener("click", () => {
  renderProjectModal(currentProjectIndex + 1);
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") renderProjectModal(currentProjectIndex + 1);
  if (e.key === "ArrowLeft") renderProjectModal(currentProjectIndex - 1);
});

// Copy Contact Info
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    } catch {
      btn.textContent = "Failed";
    }
  });
});

// Interactive Sand-Like Scattered Dot Field (Hero Section)
const dotCanvas = document.getElementById("heroDotCanvas");

if (dotCanvas) {
  const ctx = dotCanvas.getContext("2d");
  const DOT_COUNT = 340;
  const BRUSH_RADIUS = 38;

  let width = 0;
  let height = 0;
  let dots = [];
  const pointer = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, vx: 0, vy: 0, active: false };

  function seededRandom(seed) {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  }

  function buildDotGrid() {
    const dpr = window.devicePixelRatio || 1;
    const rect = dotCanvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;

    dotCanvas.width = width * dpr;
    dotCanvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    let seed = 42;

    for (let i = 0; i < DOT_COUNT; i++) {
      const rx = Math.pow(seededRandom(seed++), 0.78);
      const x = 16 + rx * (width - 24);
      const y = 16 + seededRandom(seed++) * (height - 32);
      const isTerracotta = seededRandom(seed++) > 0.65;
      const radius = 1.4 + seededRandom(seed++) * 1.4; // Consistent grain sizes (no fisheye)

      dots.push({
        x,
        y,
        vx: 0,
        vy: 0,
        radius,
        isTerracotta
      });
    }
  }

  function animateDots() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];

      // 1. Cursor sweeps grains aside + drags them slightly in swipe direction
      if (pointer.active) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < BRUSH_RADIUS && dist > 0.001) {
          const falloff = 1 - dist / BRUSH_RADIUS;
          const nx = dx / dist;
          const ny = dy / dist;

          // Heavier resistance: requires closer, more deliberate movement to shift grains
          const resistance = falloff * falloff;
          dot.vx += (nx * 0.85 + pointer.vx * 0.06) * resistance;
          dot.vy += (ny * 0.85 + pointer.vy * 0.06) * resistance;
        }
      }

      // 2. Tighter grain-to-grain collision so packed piles resist pushing even more
      for (let j = i + 1; j < dots.length; j++) {
        const other = dots[j];
        const dx = other.x - dot.x;
        const dy = other.y - dot.y;
        const minDist = dot.radius + other.radius + 2.5;
        const distSq = dx * dx + dy * dy;

        if (distSq < minDist * minDist && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const overlap = (minDist - dist) * 0.26;
          const nx = dx / dist;
          const ny = dy / dist;

          dot.x -= nx * overlap;
          dot.y -= ny * overlap;
          other.x += nx * overlap;
          other.y += ny * overlap;
        }
      }

      // 3. Very high surface friction so grains stop almost immediately
      dot.x += dot.vx;
      dot.y += dot.vy;
      dot.vx *= 0.52;
      dot.vy *= 0.52;

      // Keep grains inside the right-side zone
      const minX = 12;
      const maxX = width - 12;
      const minY = 12;
      const maxY = height - 12;
      if (dot.x < minX) { dot.x = minX; dot.vx *= -0.3; }
      if (dot.x > maxX) { dot.x = maxX; dot.vx *= -0.3; }
      if (dot.y < minY) { dot.y = minY; dot.vy *= -0.3; }
      if (dot.y > maxY) { dot.y = maxY; dot.vy *= -0.3; }

      // Fade opacity near the left edge so there is no hard vertical cutoff
      const edgeFade = Math.min(1, Math.max(0, (dot.x - 12) / (width * 0.22)));
      const speed = Math.hypot(dot.vx, dot.vy);
      const baseAlpha = dot.isTerracotta ? 0.32 : 0.38;
      const alpha = Math.min(0.95, baseAlpha + speed * 0.12) * edgeFade;

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fillStyle = dot.isTerracotta
        ? `rgba(194, 73, 29, ${alpha})`
        : `rgba(122, 152, 128, ${alpha})`;
      ctx.fill();
    }

    // Decay pointer velocity when cursor pauses
    pointer.vx *= 0.6;
    pointer.vy *= 0.6;

    requestAnimationFrame(animateDots);
  }

  dotCanvas.addEventListener("mousemove", (e) => {
    const rect = dotCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (pointer.active) {
      pointer.vx = Math.max(-25, Math.min(25, x - pointer.prevX));
      pointer.vy = Math.max(-25, Math.min(25, y - pointer.prevY));
    }
    pointer.prevX = x;
    pointer.prevY = y;
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
  });

  dotCanvas.addEventListener("mouseleave", () => {
    pointer.active = false;
    pointer.vx = 0;
    pointer.vy = 0;
  });

  dotCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches.length) return;
      const rect = dotCanvas.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;

      if (pointer.active) {
        pointer.vx = Math.max(-25, Math.min(25, x - pointer.prevX));
        pointer.vy = Math.max(-25, Math.min(25, y - pointer.prevY));
      }
      pointer.prevX = x;
      pointer.prevY = y;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    },
    { passive: true }
  );

  dotCanvas.addEventListener("touchend", () => {
    pointer.active = false;
    pointer.vx = 0;
    pointer.vy = 0;
  });

  window.addEventListener("resize", buildDotGrid);
  buildDotGrid();
  animateDots();
}

// Smooth scroll to the very top (0px) for HOME, brand mark, and Back to top
document.querySelectorAll('a[href="#top"], a[href="#home"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#home");
  });
});
