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

// Interactive Wipeable Frosted Glass (Hero Section)
const frostWindow = document.getElementById("heroFrostWindow");
const baseCanvas = document.getElementById("frostBaseCanvas");
const topCanvas = document.getElementById("frostTopCanvas");

if (frostWindow && baseCanvas && topCanvas) {
  const baseCtx = baseCanvas.getContext("2d");
  const topCtx = topCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let lastPoint = null;

  // Draw the crisp warm shapes underneath the frosted glass
  function drawUnderlyingArt() {
    baseCtx.clearRect(0, 0, width, height);

    // Warm cream base
    baseCtx.fillStyle = "#F6F2E9";
    baseCtx.fillRect(0, 0, width, height);

    // Large sage circle (bottom-left)
    baseCtx.beginPath();
    baseCtx.arc(width * 0.34, height * 0.64, width * 0.27, 0, Math.PI * 2);
    baseCtx.fillStyle = "#9EB3A2";
    baseCtx.fill();

    // Bold terracotta arch/circle (top-right)
    baseCtx.beginPath();
    baseCtx.arc(width * 0.68, height * 0.36, width * 0.23, 0, Math.PI * 2);
    baseCtx.fillStyle = "#C2491D";
    baseCtx.fill();

    // Overlapping soft terracotta-blush pill (center)
    baseCtx.save();
    baseCtx.translate(width * 0.52, height * 0.52);
    baseCtx.rotate(-0.42);
    baseCtx.beginPath();
    baseCtx.roundRect(-width * 0.26, -height * 0.09, width * 0.52, height * 0.18, 999);
    baseCtx.fillStyle = "rgba(232, 165, 138, 0.85)";
    baseCtx.fill();
    baseCtx.restore();

    // Small crisp dark-ink & sage accents
    baseCtx.beginPath();
    baseCtx.arc(width * 0.27, height * 0.28, width * 0.055, 0, Math.PI * 2);
    baseCtx.fillStyle = "#25282A";
    baseCtx.fill();

    baseCtx.beginPath();
    baseCtx.arc(width * 0.74, height * 0.72, width * 0.08, 0, Math.PI * 2);
    baseCtx.fillStyle = "#DCE4DC";
    baseCtx.fill();
  }

  // Paint the milky frosted glass layer on top
  function fillFrostLayer(alpha = 1) {
    topCtx.save();
    topCtx.globalCompositeOperation = "source-over";
    topCtx.globalAlpha = alpha;

    // Frosted milky-cream gradient
    const grad = topCtx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "rgba(250, 248, 243, 0.94)");
    grad.addColorStop(0.5, "rgba(243, 239, 230, 0.90)");
    grad.addColorStop(1, "rgba(232, 236, 230, 0.94)");
    topCtx.fillStyle = grad;
    topCtx.fillRect(0, 0, width, height);

    // Subtle frosted grain texture so it feels like real etched/fogged glass
    topCtx.fillStyle = "rgba(255, 255, 255, 0.35)";
    for (let i = 0; i < 180; i++) {
      const gx = ((i * 73) % 100) * (width / 100);
      const gy = ((i * 137) % 100) * (height / 100);
      topCtx.fillRect(gx, gy, 1.5, 1.5);
    }

    topCtx.restore();
  }

  function resizeFrost() {
    const dpr = window.devicePixelRatio || 1;
    const rect = frostWindow.getBoundingClientRect();
    width = rect.width;
    height = rect.height;

    [baseCanvas, topCanvas].forEach((c) => {
      c.width = width * dpr;
      c.height = height * dpr;
    });

    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    topCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawUnderlyingArt();
    fillFrostLayer(1);
  }

  // Wipe away frost along cursor path with a soft feathered edge
  function wipeAt(x, y) {
    const brushRadius = 38;
    topCtx.save();
    topCtx.globalCompositeOperation = "destination-out";

    const drawSpot = (px, py) => {
      const radial = topCtx.createRadialGradient(px, py, brushRadius * 0.25, px, py, brushRadius);
      radial.addColorStop(0, "rgba(0, 0, 0, 0.95)");
      radial.addColorStop(0.65, "rgba(0, 0, 0, 0.45)");
      radial.addColorStop(1, "rgba(0, 0, 0, 0)");
      topCtx.fillStyle = radial;
      topCtx.beginPath();
      topCtx.arc(px, py, brushRadius, 0, Math.PI * 2);
      topCtx.fill();
    };

    if (lastPoint) {
      const dist = Math.hypot(x - lastPoint.x, y - lastPoint.y);
      const steps = Math.max(1, Math.floor(dist / 6));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        drawSpot(
          lastPoint.x + (x - lastPoint.x) * t,
          lastPoint.y + (y - lastPoint.y) * t
        );
      }
    } else {
      drawSpot(x, y);
    }

    topCtx.restore();
    lastPoint = { x, y };
  }

  // Slowly re-fog the glass back to its original frosted state
  function refogLoop() {
    fillFrostLayer(0.022);
    requestAnimationFrame(refogLoop);
  }

  topCanvas.addEventListener("mousemove", (e) => {
    const rect = topCanvas.getBoundingClientRect();
    wipeAt(e.clientX - rect.left, e.clientY - rect.top);
  });

  topCanvas.addEventListener("mouseleave", () => {
    lastPoint = null;
  });

  topCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches.length) return;
      const rect = topCanvas.getBoundingClientRect();
      wipeAt(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
    },
    { passive: true }
  );

  topCanvas.addEventListener("touchend", () => {
    lastPoint = null;
  });

  window.addEventListener("resize", resizeFrost);
  resizeFrost();
  refogLoop();
}

// Smooth scroll to the very top (0px) for HOME, brand mark, and Back to top
document.querySelectorAll('a[href="#top"], a[href="#home"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#home");
  });
});
