const profile = {
  shortName: "Liquinda Metwoda",
  phone: "+233 50 123 4567",
  email: "liquinda.metwoda@dti.edu.gh",
  location: "Accra, Ghana",
  linkedin: "https://www.linkedin.com/in/liquinda-metwoda",
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: 1, suffix: "+", label: "Years of Training" },
  { value: 7, suffix: "", label: "Core Skill Areas" },
  { value: 2, suffix: "", label: "Certifications Earned" },
  { value: 100, suffix: "%", label: "Commitment to Safety" },
];

const timeline = [
  {
    year: "2022",
    title: "Enrollment at DTI",
    description:
      "Began formal training in Precision Welding and Fabrication at the Design and Technology Institute, building foundational knowledge in metallurgy, safety, and workshop practice.",
  },
  {
    year: "2023",
    title: "Practical Workshop Training",
    description:
      "Intensive hands-on practice across GMAW and SMAW processes, thermal cutting, blueprint interpretation, and grinding - producing industry-grade welded joints and fabrications.",
  },
  {
    year: "2024",
    title: "AWS Certification",
    description:
      "Achieved American Welding Society certification, validating practical proficiency in welding processes, inspection standards, and occupational safety protocols.",
  },
  {
    year: "2025",
    title: "Career Development",
    description:
      "Advancing toward a professional fabrication career - expanding into structural steel work, inspection, and quality assurance with a focus on continuous improvement.",
  },
];

const technicalSkills = [
  {
    title: "Gas Metal Arc Welding (GMAW)",
    icon: "G",
    skills: [
      { label: "Equipment Setup", level: 88 },
      { label: "Machine Calibration", level: 82 },
      { label: "Wire Feed Control", level: 85 },
      { label: "Shielding Gas Selection", level: 78 },
      { label: "Weld Bead Production", level: 90 },
    ],
  },
  {
    title: "Shielded Metal Arc Welding (SMAW)",
    icon: "S",
    skills: [
      { label: "Arc Striking", level: 86 },
      { label: "Electrode Selection", level: 80 },
      { label: "Vertical Welding", level: 75 },
      { label: "Multi-pass Welding", level: 78 },
    ],
  },
  {
    title: "Thermal Cutting",
    icon: "T",
    skills: [
      { label: "Oxy-fuel Cutting", level: 84 },
      { label: "Plasma Cutting", level: 80 },
      { label: "Flame Adjustment", level: 82 },
    ],
  },
  {
    title: "Blueprint Reading",
    icon: "B",
    skills: [
      { label: "Engineering Drawings", level: 85 },
      { label: "Welding Symbols", level: 88 },
      { label: "Dimensions", level: 86 },
      { label: "Tolerances", level: 80 },
    ],
  },
  {
    title: "Welding Inspection",
    icon: "I",
    skills: [
      { label: "Visual Inspection", level: 87 },
      { label: "Defect Identification", level: 83 },
      { label: "Quality Assurance", level: 80 },
    ],
  },
  {
    title: "Grinding & Finishing",
    icon: "F",
    skills: [
      { label: "Surface Preparation", level: 90 },
      { label: "Weld Cleaning", level: 88 },
      { label: "Edge Finishing", level: 84 },
    ],
  },
  {
    title: "Equipment Handling",
    icon: "E",
    skills: [
      { label: "Machine Operation", level: 88 },
      { label: "Preventive Maintenance", level: 82 },
      { label: "Tool Inspection", level: 86 },
    ],
  },
];

const occupationalSafety = [
  ["PPE", "Proper use of helmets, gloves, aprons, and respirators for full-body protection."],
  ["Hazard Identification", "Spotting and assessing workplace hazards before they become incidents."],
  ["Fire Prevention", "Controlling ignition sources and maintaining fire-watch protocols."],
  ["Electrical Safety", "Safe handling of welding circuits, grounds, and powered equipment."],
  ["Gas Cylinder Safety", "Secure storage, handling, and regulator use for compressed gases."],
  ["Risk Assessment", "Evaluating tasks for risk and implementing mitigation controls."],
  ["Emergency Response", "Prepared for incidents with first aid, evacuation, and reporting."],
  ["Safe Lifting", "Ergonomic material handling to prevent strain and injury."],
  ["Workshop Housekeeping", "Clean, organized workspaces that reduce slips, trips, and fire risk."],
];

const workshopSafety = [
  ["Safe Machine Operation", "Operating equipment within rated limits with proper guards in place."],
  ["Workshop Organization", "Logical layout of stations, materials, and walkways for safe flow."],
  ["Material Handling", "Storing, moving, and staging stock with mechanical aids and teamwork."],
  ["Ventilation", "Maintaining airflow and fume extraction to protect respiratory health."],
  ["Lockout/Tagout Awareness", "Isolating energy sources before service or maintenance work."],
  ["Waste Disposal", "Segregating scrap, consumables, and hazardous waste responsibly."],
  ["Safe Work Procedures", "Following documented procedures for every recurring task."],
];

const projects = [
  {
    title: "GMAW Weld Plate",
    description:
      "Produced a series of gas metal arc welds on mild steel plate, focusing on consistent bead profile, penetration, and travel speed.",
    skills: ["GMAW", "Machine Calibration", "Wire Feed Control"],
    tools: ["MIG Welder", "Wire Brush", "Angle Grinder"],
    outcome: "Consistent, defect-free beads meeting visual inspection criteria.",
    image: "/images/work1.jpeg",
  },
  {
    title: "SMAW Practice Joint",
    description:
      "Completed shielded metal arc welded joints in multiple positions, emphasizing arc stability and slag control.",
    skills: ["SMAW", "Arc Striking", "Multi-pass Welding"],
    tools: ["Stick Welder", "E6013/E7018 Electrodes", "Chipping Hammer"],
    outcome: "Sound joints with clean slag removal and proper reinforcement.",
    image: "/images/work2.jpeg",
  },
  {
    title: "Steel Frame Fabrication",
    description:
      "Fabricated a structural steel frame from blueprint, handling cutting, fitting, tack-welding, and final weld-out.",
    skills: ["Blueprint Reading", "Fabrication", "SMAW"],
    tools: ["Chop Saw", "Square", "Welder", "Clamps"],
    outcome: "Square, dimensionally accurate frame within tolerance.",
    image: "/images/work3.jpeg",
  },
  {
    title: "Thermal Cutting Exercise",
    description:
      "Performed oxy-fuel and plasma cutting on plate stock, producing clean, straight cuts with minimal dross.",
    skills: ["Oxy-fuel Cutting", "Plasma Cutting", "Flame Adjustment"],
    tools: ["Oxy-fuel Torch", "Plasma Cutter", "Tip Cleaners"],
    outcome: "Clean cut edges ready for fit-up with minimal post-processing.",
    image: "/images/work4.jpeg",
  },
  {
    title: "Blueprint-Based Fabrication",
    description:
      "Interpreted engineering drawings to fabricate a bracket assembly, applying welding symbols and tolerances.",
    skills: ["Blueprint Reading", "Welding Symbols", "Tolerances"],
    tools: ["Drawings", "Calipers", "Welder", "Grinder"],
    outcome: "Assembly met all dimensional and weld-size specifications.",
    image: "/images/WhatsApp Image 2026-08-08 at 6.25.38 PM.jpeg",
  },
  {
    title: "Weld Inspection Practice",
    description:
      "Conducted visual inspection of welded joints, identifying surface defects and documenting findings.",
    skills: ["Visual Inspection", "Defect Identification", "QA"],
    tools: ["Inspection Gauge", "Magnifier", "Checklist"],
    outcome: "Detailed inspection reports with accurate defect classification.",
    image: "public/images/WhatsApp Image 2026-08-08 at 6.34.48 PM.jpeg",
  },
];

const certifications = [
  {
    title: "AWS Certification",
    issuer: "American Welding Society",
    year: "2024",
    description:
      "Certified proficiency in core welding processes, inspection standards, and occupational safety - a recognized benchmark of welding competence.",
    status: "Earned",
  },
  {
    title: "Precision Welding & Fabrication Certificate",
    issuer: "Design and Technology Institute",
    year: "2025",
    description:
      "Comprehensive certificate covering GMAW, SMAW, thermal cutting, blueprint reading, inspection, and workshop safety.",
    status: "Earned",
  },
  {
    title: "Advanced Welding Inspection",
    issuer: "Target Certification",
    year: "In Progress",
    description:
      "Pursuing advanced credentials in welding inspection and quality assurance to expand career opportunities.",
    status: "In Progress",
  },
];

const professionalSkills = [
  "Communication",
  "Teamwork",
  "Leadership",
  "Critical Thinking",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Professional Ethics",
  "Attention to Detail",
  "Continuous Learning",
];

const galleryItems = [
  ["/images/about.jpeg", "About portrait", "Portrait"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.38 PM (1).jpeg", "Workshop setup and preparation", "Workshop"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.38 PM (2).jpeg", "Welding workstation", "Workshop"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.39 PM.jpeg", "Metal fabrication close-up", "Fabrication"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.39 PM (1).jpeg", "Welding in progress", "Welding"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.39 PM (2).jpeg", "Workshop tools and materials", "Equipment"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.40 PM (1).jpeg", "Inspection and measurement", "Inspection"],
  ["/images/WhatsApp Image 2026-08-08 at 6.25.40 PM.jpeg", "Finished weld joint", "Welding"],
  ["/images/WhatsApp Image 2026-08-08 at 6.34.49 PM (1).jpeg", "Steel cutting and prep", "Fabrication"],
  ["/images/WhatsApp Image 2026-08-08 at 6.34.49 PM (2).jpeg", "Workshop safety gear", "Safety"],
  ["/images/WhatsApp Image 2026-08-08 at 6.34.49 PM.jpeg", "Precision grinding work", "Grinding"],
  ["/images/WhatsApp Image 2026-08-08 at 6.34.50 PM (1).jpeg", "Final fabrication assembly", "Fabrication"],
  ["/images/WhatsApp Image 2026-08-08 at 6.34.50 PM.jpeg", "Completed workshop project", "Workshop"],
];

const $ = (selector, root = document) => root.querySelector(selector);

const renderNav = () => {
  const makeItem = (item) => `<li><a href="${item.href}">${item.label}</a></li>`;
  $("#desktop-nav").innerHTML = navItems.map(makeItem).join("");
  $("#mobile-nav").innerHTML = navItems.map(makeItem).join("");
  $("#footer-nav").innerHTML = navItems.map(makeItem).join("");
};

const renderContent = () => {
  $("#stats").innerHTML = stats
    .map(
      (stat) => `
        <div class="stat" data-target="${stat.value}" data-suffix="${stat.suffix}">
          <strong>0${stat.suffix}</strong>
          <span>${stat.label}</span>
        </div>`
    )
    .join("");

  $("#timeline").innerHTML = timeline
    .map(
      (item) => `
        <li class="reveal">
          <time>${item.year}</time>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </li>`
    )
    .join("");

  $("#technical-skills").innerHTML = technicalSkills
    .map(
      (group) => `
        <article class="card skill-card reveal">
          <div class="icon-box">${group.icon}</div>
          <h3 class="card-title">${group.title}</h3>
          <div class="skill-list">
            ${group.skills
              .map(
                (skill) => `
                  <div class="skill-line">
                    <div class="skill-meta"><span>${skill.label}</span><strong>${skill.level}%</strong></div>
                    <div class="bar"><span data-width="${skill.level}%"></span></div>
                  </div>`
              )
              .join("")}
          </div>
        </article>`
    )
    .join("");

  renderSafety("#occupational-safety", occupationalSafety);
  renderSafety("#workshop-safety", workshopSafety);
  renderProjects();
  renderCertifications();
  renderProfessionalSkills();
  renderGallery();
  renderContact();
  $("#copyright").textContent = `© ${new Date().getFullYear()} ${profile.shortName}. All rights reserved.`;
};

const renderSafety = (selector, items) => {
  $(selector).innerHTML = items
    .map(
      ([title, description], index) => `
        <article class="card safety-card reveal">
          <div class="icon-box">${String(index + 1).padStart(2, "0")}</div>
          <h3 class="card-title">${title}</h3>
          <p>${description}</p>
        </article>`
    )
    .join("");
};

const renderProjects = () => {
  $("#projects").innerHTML = projects
    .map(
      (project) => `
        <article class="card project-card reveal">
          <div class="project-image"><img src="${project.image}" alt="${project.title}" loading="lazy"></div>
          <div class="project-body">
            <h3 class="card-title">${project.title}</h3>
            <p>${project.description}</p>
            <div class="mini-heading">Skills Applied</div>
            <div class="chips">${project.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
            <div class="mini-heading">Tools Used</div>
            <p>${project.tools.join(" - ")}</p>
            <p class="outcome"><strong>Outcome: </strong>${project.outcome}</p>
          </div>
        </article>`
    )
    .join("");
};

const renderCertifications = () => {
  $("#certifications-grid").innerHTML = certifications
    .map(
      (cert) => `
        <article class="card cert-card reveal">
          <span class="cert-status">${cert.status}</span>
          <h3 class="card-title">${cert.title}</h3>
          <small>${cert.issuer} - ${cert.year}</small>
          <p>${cert.description}</p>
        </article>`
    )
    .join("");
};

const renderProfessionalSkills = () => {
  $("#professional-skills").innerHTML = professionalSkills
    .map(
      (skill) => `
        <div class="card professional-card reveal">
          <div class="icon-box">${skill.slice(0, 1)}</div>
          <h3 class="card-title">${skill}</h3>
        </div>`
    )
    .join("");
};

const renderGallery = () => {
  $("#gallery-grid").innerHTML = galleryItems
    .map(
      ([src, alt, category], index) => `
        <button class="gallery-item reveal" type="button" data-index="${index}" aria-label="Open image: ${alt}">
          <img src="${src}" alt="${alt}" loading="lazy">
          <span>${category}</span>
        </button>`
    )
    .join("");
};

const renderContact = () => {
  const contactItems = [
    ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Location", profile.location, "#contact"],
    ["LinkedIn", "liquinda-metwoda", profile.linkedin],
  ];
  $("#contact-grid").innerHTML = contactItems
    .map(
      ([label, value, href]) => `
        <a class="card contact-item" href="${href}" ${label === "LinkedIn" ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <div class="icon-box">${label.slice(0, 1)}</div>
          <div><strong>${label}</strong><span>${value}</span></div>
        </a>`
    )
    .join("");
};

const setupNavigation = () => {
  const header = $("#site-header");
  const menuButton = $("#menu-button");
  const mobileMenu = $("#mobile-menu");
  const progress = $(".scroll-progress span");
  const navLinks = [...document.querySelectorAll(".desktop-nav a, .mobile-menu a")];

  const closeMenu = () => {
    menuButton.classList.remove("is-open");
    mobileMenu.classList.remove("open");
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    progress.style.width = max > 0 ? `${(doc.scrollTop / max) * 100}%` : "0%";

    const activeSection = navItems.find((item) => {
      const section = $(item.href);
      if (!section) return false;
      const rect = section.getBoundingClientRect();
      return rect.top <= 125 && rect.bottom >= 125;
    });

    if (activeSection) {
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === activeSection.href));
    }
  };

  menuButton.addEventListener("click", () => {
    const open = !mobileMenu.classList.contains("open");
    menuButton.classList.toggle("is-open", open);
    mobileMenu.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute("download")) return;
    const target = $(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: "smooth" });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
};

const setupObservers = () => {
  const observed = [...document.querySelectorAll(".observe")];
  const revealItems = [...document.querySelectorAll(".reveal")];

  if (!("IntersectionObserver" in window)) {
    observed.forEach((el) => el.classList.add("is-visible"));
    revealItems.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".bar span").forEach((bar) => (bar.style.width = bar.dataset.width));
    runCounters();
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".bar span").forEach((bar) => (bar.style.width = bar.dataset.width));
        if (entry.target.id === "home") runCounters();
        sectionObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  observed.forEach((el) => sectionObserver.observe(el));
};

let countersStarted = false;
const runCounters = () => {
  if (countersStarted) return;
  countersStarted = true;
  document.querySelectorAll(".stat").forEach((stat) => {
    const target = Number(stat.dataset.target);
    const suffix = stat.dataset.suffix || "";
    const output = $("strong", stat);
    const start = performance.now();
    const duration = 1500;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      output.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
};

const setupGallery = () => {
  const lightbox = $("#lightbox");
  const image = $(".lightbox img");
  const caption = $(".lightbox figcaption");
  let active = 0;

  const show = (index) => {
    active = (index + galleryItems.length) % galleryItems.length;
    const [src, alt, category] = galleryItems[active];
    image.src = src;
    image.alt = alt;
    caption.textContent = `${category} - ${alt}`;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  };

  $("#gallery-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-item");
    if (button) show(Number(button.dataset.index));
  });

  $(".lightbox-close").addEventListener("click", close);
  $(".lightbox-prev").addEventListener("click", () => show(active - 1));
  $(".lightbox-next").addEventListener("click", () => show(active + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  window.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(active - 1);
    if (event.key === "ArrowRight") show(active + 1);
  });
};

const setupForm = () => {
  const form = $("#contact-form");
  const button = $("#send-button");
  const note = $("#form-note");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    button.textContent = "Message Sent";
    note.hidden = false;
    window.setTimeout(() => {
      button.textContent = "Send Message";
      note.hidden = true;
    }, 4000);
  });
};

const setupSparks = () => {
  const canvas = $("#spark-canvas");
  const ctx = canvas.getContext("2d");
  let animation = 0;
  let width = 0;
  let height = 0;
  let sparks = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const emit = () => {
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const speed = 2 + Math.random() * 4;
      sparks.push({
        x: Math.random() * width,
        y: height * (0.55 + Math.random() * 0.3),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 40 + Math.random() * 40,
        size: 1 + Math.random() * 2.2,
        hue: 18 + Math.random() * 20,
      });
    }
  };

  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    emit();
    sparks = sparks.filter((spark) => spark.life < spark.maxLife);
    sparks.forEach((spark) => {
      spark.life += 1;
      spark.vy += 0.12;
      spark.vx *= 0.99;
      spark.x += spark.vx;
      spark.y += spark.vy;
      const alpha = 1 - spark.life / spark.maxLife;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${spark.hue}, 100%, ${55 + alpha * 20}%, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsla(${spark.hue}, 100%, 60%, ${alpha})`;
      ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
    animation = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener("resize", resize);
  animation = requestAnimationFrame(tick);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(animation);
    else animation = requestAnimationFrame(tick);
  });
};

renderNav();
renderContent();
setupNavigation();
setupObservers();
setupGallery();
setupForm();
setupSparks();
