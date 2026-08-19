import L from "leaflet";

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
  { label: "Quiz", href: "#quiz" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: 11, suffix: " Mos", label: "Intensive DTI Training (Oct 2025 - Aug 2026)" },
  { value: 7, suffix: "", label: "Core Technical Disciplines" },
  { value: 3, suffix: "", label: "AWS & DTI Credentials Earned" },
  { value: 100, suffix: "%", label: "Commitment to Safety Standards" },
];

const timeline = [
  {
    year: "Oct 2025",
    title: "Enrollment & Core Metallurgy at DTI",
    description:
      "Began formal intensive training in Precision Welding and Fabrication at the Design and Technology Institute, building foundational mastery in metallurgy, safety protocols, and machine calibration.",
  },
  {
    year: "Dec 2025",
    title: "Practical Workshop & Joint Mastery",
    description:
      "Intensive hands-on execution across GMAW and SMAW processes, thermal cutting, blueprint interpretation, and grinding - producing certified welded joints and fit-ups.",
  },
  {
    year: "Apr 2026",
    title: "AWS Certification Earned",
    description:
      "Achieved American Welding Society certification, validating verified practical proficiency in core welding processes, visual inspection standards, and occupational safety compliance.",
  },
  {
    year: "Aug 2026",
    title: "Advanced Fabrication & Capstone",
    description:
      "Completed multi-process structural steel fabrication assemblies, precision grinding, and advanced QA inspection exercises ready for professional industrial deployment.",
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
    date: "Nov 2025",
    description:
      "Produced a series of gas metal arc welds on mild steel plate, focusing on consistent bead profile, penetration, and travel speed.",
    skills: ["GMAW", "Machine Calibration", "Wire Feed Control"],
    tools: ["MIG Welder", "Wire Brush", "Angle Grinder"],
    outcome: "Consistent, defect-free beads meeting visual inspection criteria.",
    image: "/images/work1.webp",
  },
  {
    title: "SMAW Practice Joint",
    date: "Jan 2026",
    description:
      "Completed shielded metal arc welded joints in multiple positions, emphasizing arc stability and slag control.",
    skills: ["SMAW", "Arc Striking", "Multi-pass Welding"],
    tools: ["Stick Welder", "E6013/E7018 Electrodes", "Chipping Hammer"],
    outcome: "Sound joints with clean slag removal and proper reinforcement.",
    image: "/images/work2.webp",
  },
  {
    title: "Steel Frame Fabrication",
    date: "Mar 2026",
    description:
      "Fabricated a structural steel frame from blueprint, handling cutting, fitting, tack-welding, and final weld-out.",
    skills: ["Blueprint Reading", "Fabrication", "SMAW"],
    tools: ["Chop Saw", "Square", "Welder", "Clamps"],
    outcome: "Square, dimensionally accurate frame within tolerance.",
    image: "/images/work3.webp",
  },
  {
    title: "Thermal Cutting Exercise",
    date: "May 2026",
    description:
      "Performed oxy-fuel and plasma cutting on plate stock, producing clean, straight cuts with minimal dross.",
    skills: ["Oxy-fuel Cutting", "Plasma Cutting", "Flame Adjustment"],
    tools: ["Oxy-fuel Torch", "Plasma Cutter", "Tip Cleaners"],
    outcome: "Clean cut edges ready for fit-up with minimal post-processing.",
    image: "/images/work4.webp",
  },
  {
    title: "Blueprint-Based Fabrication",
    date: "Jun 2026",
    description:
      "Interpreted engineering drawings to fabricate a bracket assembly, applying welding symbols and tolerances.",
    skills: ["Blueprint Reading", "Welding Symbols", "Tolerances"],
    tools: ["Drawings", "Calipers", "Welder", "Grinder"],
    outcome: "Assembly met all dimensional and weld-size specifications.",
    image: "/images/WhatsApp Image 2026-08-08 at 6.25.38 PM.webp",
  },
  {
    title: "Weld Inspection Practice",
    date: "Aug 2026",
    description:
      "Conducted visual inspection of welded joints, identifying surface defects and documenting findings.",
    skills: ["Visual Inspection", "Defect Identification", "QA"],
    tools: ["Inspection Gauge", "Magnifier", "Checklist"],
    outcome: "Detailed inspection reports with accurate defect classification.",
    image: "/images/WhatsApp Image 2026-08-08 at 6.34.48 PM.webp",
  },
];

const certifications = [
  {
    title: "AWS Certification",
    issuer: "American Welding Society",
    year: "April 2026",
    description:
      "Certified proficiency in core welding processes, inspection standards, and occupational safety - a recognized international benchmark of welding competence.",
    status: "Earned",
  },
  {
    title: "Precision Welding & Fabrication Certificate",
    issuer: "Design and Technology Institute",
    year: "July 2026",
    description:
      "Comprehensive certificate covering GMAW, SMAW, thermal cutting, blueprint reading, inspection, and workshop safety protocols.",
    status: "Earned",
  },
  {
    title: "Advanced Welding Inspection (QA/QC)",
    issuer: "Target Certification / AWS Standards",
    year: "August 2026",
    description:
      "Advanced credential in visual welding inspection, defect identification, non-destructive evaluation, and quality assurance documentation.",
    status: "Completed",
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
  [
    "/images/work-vid.webm",
    "Workshop demonstration showcasing SMAW welding, metal grinding, and structural steel assembly",
    "Video",
    true,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.38 PM (1).webp",
    "Fabrication workbench setup with framing squares, locking C-clamps, and steel stock",
    "Workshop",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.38 PM (2).webp",
    "Dedicated GMAW/MIG welding bay with shielding gas cylinder and ground clamp attached",
    "Workshop",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.38 PM.webp",
    "Completed fabricated bracket showing clean weld contours and solid joint penetration",
    "Fabrication",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.39 PM.webp",
    "Close-up of beveled steel joint prepared with precision tack welds prior to root pass",
    "Fabrication",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.39 PM (1).webp",
    "Welder actively executing a shielded metal arc weld with visible arc glow and slag formation",
    "Welding",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.39 PM (2).webp",
    "Workshop layout displaying angle grinders, wire brushes, chipping hammers, and measuring calipers",
    "Equipment",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.40 PM (1).webp",
    "Quality assurance inspection using fillet weld gauges to verify throat thickness and leg length",
    "Inspection",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.25.40 PM.webp",
    "Completed multi-pass fillet weld on carbon steel with clean ripple profile and zero undercut",
    "Welding",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.48 PM.webp",
    "Precision steel pipe fit-up aligned with high-low gauge prior to circumferential weld-out",
    "Fabrication",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.49 PM (1).webp",
    "Thermal cutting station demonstrating oxy-fuel flame cutting on heavy-gauge steel plate",
    "Fabrication",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.49 PM (2).webp",
    "Personal protective equipment display with auto-darkening helmet, leather welding gloves, and safety goggles",
    "Safety",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.49 PM.webp",
    "Angle grinding operation smoothing out weld seams and prepping steel surfaces for finishing",
    "Grinding",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.50 PM (1).webp",
    "Structural steel bracket assembly fitted and aligned according to blueprint tolerances",
    "Fabrication",
    false,
  ],
  [
    "/images/WhatsApp Image 2026-08-08 at 6.34.50 PM.webp",
    "Completed fabricated steel structure post-cleanup ready for dimensional verification",
    "Workshop",
    false,
  ],
  [
    "/images/work1.webp",
    "GMAW practice plate illustrating uniform wire feed travel speed and solid penetration",
    "Welding",
    false,
  ],
  [
    "/images/work2.webp",
    "SMAW multi-pass fillet weld with slag peeled off cleanly to expose smooth metallic ripples",
    "Welding",
    false,
  ],
  [
    "/images/work3.webp",
    "Welded structural steel rectangular frame checked for 90-degree squareness and diagonals",
    "Fabrication",
    false,
  ],
  [
    "/images/work4.webp",
    "Oxy-fuel flame cutting edge on 10mm plate showing square square kerf with minimal drag lines",
    "Fabrication",
    false,
  ],
];

/* ==========================================================================
   QUIZ DATASET: PRECISION WELDING SAFETY & METALLURGY THEORY
   ========================================================================== */
const quizQuestions = [
  {
    id: "q1",
    category: "Electrode Metallurgy",
    categoryGroup: "metallurgy",
    codeRef: "AWS D1.1 / ASME Sec. II-C",
    question: "In the AWS SMAW electrode classification 'E7018', what does the digit '1' specify?",
    options: [
      "Flat position only welding",
      "Welding in all positions (flat, horizontal, vertical, overhead)",
      "Flat and horizontal fillet positions only",
      "Specialized for vertical-down pipe welding only"
    ],
    correctIndex: 1,
    explanation:
      "In AWS A5.1/A5.5 electrode designations (e.g. E7018), the first two digits (70) indicate minimum tensile strength in ksi (70,000 psi), the third digit (1) signifies all-position capability, and the fourth digit (8) indicates a low-hydrogen iron-powder flux coating operating on AC or DCEP."
  },
  {
    id: "q2",
    category: "Shielding Gas Chemistry",
    categoryGroup: "gases",
    codeRef: "AWS C5.5 / ISO 14175",
    question: "When welding mild carbon steel with GMAW (MIG), what is the key advantage of a 75% Argon / 25% CO2 mix over 100% CO2?",
    options: [
      "Eliminates the requirement for ground clamps",
      "Produces a smoother arc, dramatically reduced spatter, and better puddle fluidity",
      "Increases shielding gas bottle pressure by 200%",
      "Allows welding directly over thick mill scale without any grinding"
    ],
    correctIndex: 1,
    explanation:
      "A 75/25 Ar/CO2 blend balances Argon's smooth axial arc transfer and low spatter with CO2's deep joint penetration and puddle deoxidation, creating aesthetically superior beads with minimal post-weld cleanup."
  },
  {
    id: "q3",
    category: "Safety & ANSI Z49.1",
    categoryGroup: "safety",
    codeRef: "ANSI Z49.1 / OSHA 1910.252",
    question: "Why is a minimum Shade #10 to #12 auto-darkening lens filter mandatory during high-amperage SMAW/GTAW welding?",
    options: [
      "To improve contrast when reading shop blueprints in direct sunlight",
      "To protect the eyes from permanent retinal burn and 'arc eye' (photokeratitis) caused by intense UV and IR radiation",
      "To prevent hot sparks from scratching the welder's prescription spectacles",
      "To allow the welder to look directly into the tungsten tip without shielding gas"
    ],
    correctIndex: 1,
    explanation:
      "Electric welding arcs emit high-intensity ultraviolet (UV) and infrared (IR) radiation. Unprotected exposure rapidly triggers photokeratitis ('arc eye') and irreversible retinal damage. ANSI Z49.1 mandates appropriate optical density shade filters."
  },
  {
    id: "q4",
    category: "Inspection & Symbols",
    categoryGroup: "inspection",
    codeRef: "AWS D1.1 Clause 6 (Visual QA)",
    question: "What is the primary cause of 'Undercut'—a groove melted into the base metal adjacent to the weld toe that remains unfilled?",
    options: [
      "Travel speed too slow and amperage set too low",
      "Excessively high arc voltage/amperage, improper torch angle, and excessive travel speed",
      "Using an electrode that has been properly baked in a rod oven",
      "Welding on metal preheated to 150°C"
    ],
    correctIndex: 1,
    explanation:
      "Undercut occurs when high arc energy washes away the base metal along the weld boundary while high travel speed or incorrect gun/rod angle prevents the molten filler metal from properly wetting and filling the groove, leaving a severe stress-concentrating notch."
  },
  {
    id: "q5",
    category: "Electrode Metallurgy",
    categoryGroup: "metallurgy",
    codeRef: "AWS Welding Handbook Vol. 2",
    question: "Why is DCEN (Direct Current Electrode Negative / Straight Polarity) predominantly used when TIG welding stainless and carbon steels?",
    options: [
      "It directs approximately 70% of the arc heat into the base metal workpiece, ensuring deep penetration while keeping the tungsten cooler",
      "It directs 70% of the heat into the torch handle for ergonomic preheating",
      "It produces a heavy oxide cleaning effect needed exclusively on raw aluminum",
      "It prevents the argon gas regulator from freezing up in humid weather"
    ],
    correctIndex: 0,
    explanation:
      "In DCEN, electrons flow from the negative tungsten electrode to the positive workpiece. This electron bombardment delivers approximately 70% of total heat directly into the joint for deep penetration, while preserving the tungsten tip geometry from thermal melting."
  },
  {
    id: "q6",
    category: "Safety & ANSI Z49.1",
    categoryGroup: "safety",
    codeRef: "OSHA 1910.146 / NIOSH Standards",
    question: "When welding or flame-cutting galvanized (zinc-coated) steel, what critical safety measure prevents acute 'Metal Fume Fever'?",
    options: [
      "Soaking the steel in engine oil immediately prior to striking the arc",
      "Mechanical exhaust ventilation at the arc source, wearing a particulate respirator (N95/P100), and grinding the zinc coating off joint zones",
      "Increasing welding amperage by 50% to burn off the fumes faster",
      "Welding without leather gloves to keep cool"
    ],
    correctIndex: 1,
    explanation:
      "Zinc vaporizes at 907°C into toxic white zinc oxide fumes. Inhaling these fumes causes Metal Fume Fever (chills, nausea, fever). Safety protocol requires removing the zinc coating 1–2 inches from the weld joint and utilizing local source exhaust ventilation with certified particulate respirators."
  },
  {
    id: "q7",
    category: "Inspection & Symbols",
    categoryGroup: "inspection",
    codeRef: "AWS A2.4 (Standard Welding Symbols)",
    question: "On an AWS standard engineering welding symbol, what does a flag located at the junction of the reference line and arrow signify?",
    options: [
      "The weld must be executed in the field (on-site) rather than in the fabrication shop",
      "The joint must be inspected by radiographic ultrasonic testing only",
      "Welding must only be conducted by a certified master inspector",
      "The weld requires immediate post-weld heat treatment"
    ],
    correctIndex: 0,
    explanation:
      "In AWS A2.4 welding symbol conventions, a flag placed at the intersection of the reference line and leader line indicates a 'Field Weld'—instructing fabricators that this joint is to be welded on site during structural erection, not inside the initial fab shop."
  },
  {
    id: "q8",
    category: "Shielding Gas Chemistry",
    categoryGroup: "gases",
    codeRef: "AWS C5.5 / ISO 14175",
    question: "What is the primary cause of severe surface and internal porosity in GMAW/MIG steel welds?",
    options: [
      "Using pure argon gas at 100 psi",
      "Loss of shielding gas envelope due to drafts, clogged nozzle spatter, or inadequate gas flow rate",
      "Overheating the ground clamp",
      "Using an electrode wire that matches base metal yield strength"
    ],
    correctIndex: 1,
    explanation:
      "Porosity is caused by atmospheric gases (nitrogen and oxygen) becoming entrapped in the molten weld pool during solidification. This happens when crosswinds blow away the shielding gas, spatter clogs the gas nozzle, or the flow rate is set too low (or excessively high causing turbulent air aspiration)."
  }
];

/* ==========================================================================
   INTERACTIVE MAP DATASET: ACCRA & TEMA INDUSTRIAL NETWORK
   ========================================================================== */
const mapLocations = [
  {
    id: "dti-lab",
    type: "training",
    name: "DTI Precision Fabrication & QA Bay",
    coords: [5.6496, -0.1652],
    area: "Mempeasem, East Legon, Accra",
    badge: "Primary Training Hub & QA Lab",
    description:
      "Main precision training facilities featuring dedicated GMAW/GTAW welding bays, tensile & bend mechanical testing fixtures, CNC plasma cutter, and AWS D1.1 inspection stations.",
    capabilities: ["Lincoln Electric Multi-Process Rigs", "Guided Bend Testing", "Visual QA Lab", "Thermal Oxy-Fuel Station"],
    contact: "liquinda.metwoda@dti.edu.gh"
  },
  {
    id: "tema-yard",
    type: "industrial",
    name: "Tema Heavy Structural & Marine Yard",
    coords: [5.6780, 0.0050],
    area: "Heavy Industrial Area / Port Corridor, Tema",
    badge: "Industrial Partner Facility",
    description:
      "Heavy industrial staging grounds for structural steel beam fit-ups, ASME section pipe welding, submerged arc rigging, and marine dock fabrication assemblies.",
    capabilities: ["Heavy I-Beam Framing", "6G Pipe Welding", "Structural NDT Testing", "Crane Rigging & Capstone"],
    contact: "+233 50 123 4567"
  },
  {
    id: "field-ops",
    type: "field",
    name: "Greater Accra Field Operations & Mobile QA",
    coords: [5.5800, -0.2100],
    area: "Greater Accra Metropolitan Region",
    badge: "On-Site Fabrication & Repair",
    description:
      "Mobile welding service envelope covering structural installation, emergency on-site joint repairs, precision bracket fitting, and dye-penetrant surface inspection.",
    capabilities: ["Mobile Diesel Generator (300A)", "Field SMAW/GMAW", "Dye Penetrant NDT", "Emergency Site Repairs"],
    contact: "Available for on-site commissioning"
  }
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
  $("#copyright").textContent = `© 2025–2026 ${profile.shortName}. All rights reserved.`;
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
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <h3 class="card-title">${project.title}</h3>
              ${project.date ? `<span class="project-date" style="background:rgba(255,107,0,0.12); color:var(--weld); border:1px solid rgba(255,107,0,0.25); border-radius:4px; padding:2px 8px; font-family:Oswald,sans-serif; font-size:0.75rem; letter-spacing:0.06em; text-transform:uppercase; white-space:nowrap;">${project.date}</span>` : ''}
            </div>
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

const isVideoItem = (src, isVideo) => {
  if (typeof isVideo === "boolean") return isVideo;
  return /\.(mp4|webm|ogg|mov)$/i.test(src);
};

const renderGallery = () => {
  $("#gallery-grid").innerHTML = galleryItems
    .map(
      ([src, alt, category, isVideo], index) => {
        const video = isVideoItem(src, isVideo);
        return `
        <button class="gallery-item reveal ${video ? "gallery-video-item" : ""}" type="button" data-index="${index}" aria-label="Open ${video ? "video" : "image"}: ${alt}">
          ${
            video
              ? `<div class="gallery-video-thumb">
                   <video src="${src}#t=0.5" preload="metadata" muted playsinline aria-label="Video preview: ${alt}"></video>
                   <span class="play-indicator" aria-hidden="true">▶</span>
                 </div>`
              : `<img src="${src}" alt="${alt}" loading="lazy">`
          }
          <span>${category}</span>
        </button>`;
      }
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

/* ==========================================================================
   THEME TOGGLE SYSTEM (DARK / LIGHT MODE)
   ========================================================================== */
let mapInstance = null;
let currentTileLayer = null;

const setupThemeToggle = () => {
  const toggleBtn = $("#theme-toggle");
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("theme");
  const systemPrefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (systemPrefersLight ? "light" : "dark");

  const applyTheme = (theme) => {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      toggleBtn.setAttribute("aria-label", "Switch to dark mode");
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.setAttribute("title", "Switch to dark mode");
    } else {
      document.documentElement.removeAttribute("data-theme");
      toggleBtn.setAttribute("aria-label", "Switch to light mode");
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.setAttribute("title", "Switch to light mode");
    }
    localStorage.setItem("theme", theme);
    updateMapTileTheme(theme);
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
  });
};

const updateMapTileTheme = (theme) => {
  if (!mapInstance) return;
  if (currentTileLayer) {
    mapInstance.removeLayer(currentTileLayer);
  }

  const isLight = theme === "light";
  const tileUrl = isLight
    ? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

  currentTileLayer = L.tileLayer(tileUrl, {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(mapInstance);
};

/* ==========================================================================
   INTERACTIVE WELDING QUIZ CONTROLLER & GLOBAL HIGH SCORES
   ========================================================================== */
const HIGH_SCORES_KEY = "welding_quiz_high_scores";
const LAST_PLAYER_KEY = "welding_quiz_last_player";
const SOUND_PREF_KEY = "welding_quiz_sound_enabled";

const DEFAULT_HIGH_SCORES = [
  { id: "seed-1", name: "Liquinda Metwoda (DTI)", score: 1480, accuracy: "100% (8/8)", rank: "CWI Tier", date: "Aug 15, 2026", timestamp: 1786800000000 },
  { id: "seed-2", name: "Kwame Asare (Tema Yard)", score: 1340, accuracy: "88% (7/8)", rank: "Master Fabricator", date: "Aug 14, 2026", timestamp: 1786700000000 },
  { id: "seed-3", name: "Abena Mensah (QA Lab)", score: 1220, accuracy: "88% (7/8)", rank: "Master Fabricator", date: "Aug 12, 2026", timestamp: 1786600000000 },
  { id: "seed-4", name: "Kofi Owusu (Marine Rig)", score: 980, accuracy: "75% (6/8)", rank: "Journeyman", date: "Aug 10, 2026", timestamp: 1786500000000 },
  { id: "seed-5", name: "Esi Darko (Tema Fab)", score: 860, accuracy: "63% (5/8)", rank: "Journeyman", date: "Aug 08, 2026", timestamp: 1786400000000 },
];

const escapeHtml = (str) => {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

/* ==========================================================================
   WORKSHOP SOUND SYNTHESIZER (WEB AUDIO API)
   ========================================================================== */
let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    if (AudioCtxClass) {
      audioCtx = new AudioCtxClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

// Subtle, crisp workshop 'ding' (precision anvil ping / metallic ring for success)
const playWorkshopSuccessSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.16, now);
    masterGain.connect(ctx.destination);

    // Fundamental metallic chime (bright steel ping)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(1760, now); // A6 note
    osc1.frequency.exponentialRampToValueAtTime(1520, now + 0.5);

    gain1.gain.setValueAtTime(0.9, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc1.connect(gain1);
    gain1.connect(masterGain);

    // Harmonic metallic shimmer overtone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(3520, now); // A7 octave
    osc2.frequency.exponentialRampToValueAtTime(3000, now + 0.22);

    gain2.gain.setValueAtTime(0.35, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc2.connect(gain2);
    gain2.connect(masterGain);

    // High transient ping (strike attack)
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = "triangle";
    osc3.frequency.setValueAtTime(5280, now);
    gain3.gain.setValueAtTime(0.18, now);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc3.connect(gain3);
    gain3.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    osc1.stop(now + 0.6);
    osc2.stop(now + 0.25);
    osc3.stop(now + 0.12);
  } catch (err) {
    // Non-blocking audio fallback
  }
};

// Subtle, dull workshop 'clunk' (damped iron thud / blunt plate tap for error)
const playWorkshopErrorSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.18, now);
    masterGain.connect(ctx.destination);

    // Low damped fundamental (heavy steel thud)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(135, now);
    osc1.frequency.exponentialRampToValueAtTime(45, now + 0.16);

    gain1.gain.setValueAtTime(0.85, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc1.connect(gain1);
    gain1.connect(masterGain);

    // Low muffled component
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sawtooth";
    osc2.frequency.setValueAtTime(80, now);
    osc2.frequency.exponentialRampToValueAtTime(30, now + 0.14);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(260, now);
    filter.frequency.exponentialRampToValueAtTime(80, now + 0.16);

    gain2.gain.setValueAtTime(0.5, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc2.connect(filter);
    filter.connect(gain2);
    gain2.connect(masterGain);

    osc1.start(now);
    osc2.start(now);

    osc1.stop(now + 0.2);
    osc2.stop(now + 0.18);
  } catch (err) {
    // Non-blocking audio fallback
  }
};

const setupQuiz = () => {
  const activeView = $("#quiz-active-view");
  const resultsView = $("#quiz-results-view");
  const categoryTag = $("#quiz-cat-tag");
  const progressText = $("#quiz-step-count");
  const progressFill = $("#quiz-progress-fill");
  const liveScoreEl = $("#quiz-score-val");
  const liveStreakEl = $("#quiz-streak-val");
  const liveAccuracyEl = $("#quiz-accuracy-val");
  const questionHeading = $("#quiz-question-text");
  const optionsList = $("#quiz-options-list");
  const feedbackBanner = $("#quiz-feedback-box");
  const feedbackStatus = $("#feedback-badge");
  const feedbackIcon = $("#feedback-icon");
  const feedbackTitle = $("#feedback-title");
  const feedbackCode = $("#feedback-code-badge");
  const feedbackText = $("#feedback-explanation");
  const nextBtn = $("#quiz-next-btn");

  const resultsRank = $("#results-rank-title");
  const resultsScore = $("#results-score-line");
  const resultsEvaluation = $("#results-eval-desc");
  const restartBtn = $("#quiz-restart-btn");

  const resSafety = $("#res-safety");
  const resMetallurgy = $("#res-metallurgy");
  const resGases = $("#res-gases");
  const resInspection = $("#res-inspection");

  // High Scores Elements
  const highScoreForm = $("#quiz-high-score-form");
  const playerNameInput = $("#quiz-player-name");
  const saveScoreBtn = $("#quiz-save-score-btn");
  const submitFeedback = $("#quiz-submit-feedback");
  const highScoresTbody = $("#quiz-high-scores-tbody");
  const resetScoresBtn = $("#quiz-reset-scores-btn");

  // Audio Toggle Element
  const soundToggleBtn = $("#quiz-sound-toggle");
  const soundIcon = $("#quiz-sound-icon");

  if (!activeView || !optionsList || !feedbackBanner) return;

  let isSoundOn = true;
  try {
    const savedSound = localStorage.getItem(SOUND_PREF_KEY);
    if (savedSound !== null) {
      isSoundOn = savedSound !== "false";
    }
  } catch (err) {}

  const updateSoundToggleUI = () => {
    if (!soundToggleBtn) return;
    soundToggleBtn.setAttribute("aria-pressed", isSoundOn ? "true" : "false");
    soundToggleBtn.setAttribute("title", isSoundOn ? "Workshop Audio FX: Active" : "Workshop Audio FX: Muted");
    if (soundIcon) soundIcon.textContent = isSoundOn ? "🔊" : "🔇";
    if (isSoundOn) {
      soundToggleBtn.classList.remove("is-muted");
    } else {
      soundToggleBtn.classList.add("is-muted");
    }
  };

  if (soundToggleBtn) {
    updateSoundToggleUI();
    soundToggleBtn.addEventListener("click", () => {
      isSoundOn = !isSoundOn;
      try {
        localStorage.setItem(SOUND_PREF_KEY, isSoundOn ? "true" : "false");
      } catch (err) {}
      updateSoundToggleUI();
      if (isSoundOn) {
        playWorkshopSuccessSound();
      }
    });
  }

  let currentQuestionIndex = 0;
  let score = 0;
  let streak = 0;
  let maxStreak = 0;
  let correctCount = 0;
  let answeredState = false;
  const categoryStats = {
    safety: { correct: 0, total: 0 },
    metallurgy: { correct: 0, total: 0 },
    gases: { correct: 0, total: 0 },
    inspection: { correct: 0, total: 0 },
  };

  quizQuestions.forEach((q) => {
    const group = q.categoryGroup || "safety";
    if (categoryStats[group]) {
      categoryStats[group].total += 1;
    }
  });

  const getHighScores = () => {
    try {
      const data = localStorage.getItem(HIGH_SCORES_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.warn("Failed to load high scores from localStorage", err);
    }
    return [...DEFAULT_HIGH_SCORES];
  };

  const saveHighScores = (scoresList) => {
    try {
      localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(scoresList));
    } catch (err) {
      console.warn("Failed to save high scores to localStorage", err);
    }
  };

  const renderHighScoresTable = (highlightId = null) => {
    if (!highScoresTbody) return;
    const scores = getHighScores();

    if (scores.length === 0) {
      highScoresTbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 24px; color: var(--muted);">No high scores recorded yet. Complete the quiz to be the first!</td>
        </tr>`;
      return;
    }

    const rankBadges = ["🥇 1st", "🥈 2nd", "🥉 3rd"];

    highScoresTbody.innerHTML = scores
      .slice(0, 10)
      .map((item, index) => {
        const isHighlighted = highlightId && item.id === highlightId;
        const rankLabel = rankBadges[index] || `#${index + 1}`;
        const rowClass = isHighlighted ? "high-score-row is-user-score" : "high-score-row";

        return `
          <tr class="${rowClass}">
            <td class="score-cell-rank"><strong>${rankLabel}</strong></td>
            <td class="score-cell-name">
              <span class="player-name">${escapeHtml(item.name)}</span>
              ${isHighlighted ? '<span class="recent-badge">Your Record</span>' : ""}
            </td>
            <td class="score-cell-points"><strong class="points-val">${item.score}</strong></td>
            <td class="score-cell-acc">${item.accuracy || "100%"}</td>
            <td class="score-cell-tier"><span class="tier-pill">${escapeHtml(item.rank || "Journeyman")}</span></td>
            <td class="score-cell-date">${item.date || "Today"}</td>
          </tr>
        `;
      })
      .join("");
  };

  const renderQuestion = () => {
    answeredState = false;
    if (feedbackBanner) feedbackBanner.hidden = true;
    if (activeView) activeView.hidden = false;
    if (resultsView) resultsView.hidden = true;

    const q = quizQuestions[currentQuestionIndex];
    const total = quizQuestions.length;
    const progressPercent = ((currentQuestionIndex + 1) / total) * 100;

    if (categoryTag) categoryTag.textContent = q.category;
    if (progressText) progressText.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
    if (progressFill) progressFill.style.width = `${progressPercent}%`;
    if (liveScoreEl) liveScoreEl.textContent = String(score);
    if (liveStreakEl) liveStreakEl.textContent = `🔥 ${streak}`;
    if (liveAccuracyEl) {
      const answeredTotal = currentQuestionIndex;
      const acc = answeredTotal === 0 ? 100 : Math.round((correctCount / answeredTotal) * 100);
      liveAccuracyEl.textContent = `${acc}%`;
    }
    if (questionHeading) questionHeading.textContent = q.question;

    const letters = ["A", "B", "C", "D"];
    optionsList.innerHTML = q.options
      .map(
        (optionText, idx) => `
        <button class="quiz-option-btn" type="button" data-index="${idx}" aria-label="Option ${letters[idx]}: ${optionText}">
          <span class="option-letter">${letters[idx]}</span>
          <span class="option-text">${optionText}</span>
          <span class="option-indicator" aria-hidden="true"></span>
        </button>`
      )
      .join("");

    const optionButtons = optionsList.querySelectorAll(".quiz-option-btn");
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.index)));
    });
  };

  const handleAnswer = (selectedIndex) => {
    if (answeredState) return;
    answeredState = true;

    const q = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === q.correctIndex;
    const optionButtons = optionsList.querySelectorAll(".quiz-option-btn");

    const group = q.categoryGroup || "safety";
    if (isCorrect) {
      score += 100 + streak * 20;
      streak += 1;
      if (streak > maxStreak) maxStreak = streak;
      correctCount += 1;
      if (categoryStats[group]) categoryStats[group].correct += 1;
      if (isSoundOn) playWorkshopSuccessSound();
    } else {
      streak = 0;
      if (isSoundOn) playWorkshopErrorSound();
    }

    if (liveScoreEl) liveScoreEl.textContent = String(score);
    if (liveStreakEl) liveStreakEl.textContent = `🔥 ${streak}`;
    if (liveAccuracyEl) {
      const answeredTotal = currentQuestionIndex + 1;
      const acc = Math.round((correctCount / answeredTotal) * 100);
      liveAccuracyEl.textContent = `${acc}%`;
    }

    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      const indicator = btn.querySelector(".option-indicator");

      if (idx === q.correctIndex) {
        btn.classList.add("is-correct");
        if (indicator) indicator.textContent = "✓";
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("is-incorrect");
        if (indicator) indicator.textContent = "✕";
      } else {
        btn.classList.add("is-dimmed");
      }
    });

    if (feedbackStatus) {
      feedbackStatus.className = `feedback-status-badge ${isCorrect ? "correct-badge" : "incorrect-badge"}`;
    }
    if (feedbackIcon) feedbackIcon.textContent = isCorrect ? "✓" : "✕";
    if (feedbackTitle) feedbackTitle.textContent = isCorrect ? "Verified Precision Answer" : "Specification Mismatch";
    if (feedbackCode) feedbackCode.textContent = q.codeRef;
    if (feedbackText) feedbackText.textContent = q.explanation;

    const isLast = currentQuestionIndex === quizQuestions.length - 1;
    if (nextBtn) nextBtn.textContent = isLast ? "View Complete Evaluation" : "Next Question →";
    if (feedbackBanner) {
      feedbackBanner.hidden = false;
      feedbackBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex += 1;
        renderQuestion();
      } else {
        showResults();
      }
    });
  }

  const showResults = () => {
    if (activeView) activeView.hidden = true;
    if (resultsView) resultsView.hidden = false;

    const total = quizQuestions.length;
    const accuracy = Math.round((correctCount / total) * 100);

    let rankTitle = "AWS Certified Welding Inspector (CWI) Tier";
    let evalMessage =
      "Mastery demonstrated! You possess deep command of structural codes (AWS D1.1), metallurgy, electrode classifications, shielding physics, and workshop safety protocols.";

    if (accuracy >= 85) {
      rankTitle = "Master Precision Fabricator & QA Specialist";
      evalMessage =
        "Exceptional command of welding physics and safety parameters! You demonstrate the high-precision standards demanded in international fabrication facilities.";
    } else if (accuracy >= 65) {
      rankTitle = "Journeyman Welder & Fabrication Technician";
      evalMessage =
        "Solid theoretical foundation across SMAW/GMAW processes and safety. Reviewing electrode flux drying requirements and shielding gas optimization will push you to master level.";
    } else {
      rankTitle = "Apprentice Welding Trainee";
      evalMessage =
        "Good start! Precision welding requires strict adherence to heat input parameters, PPE shade rules, and joint prep. Retake the quiz to sharpen your technical mastery.";
    }

    if (resultsRank) resultsRank.textContent = rankTitle;
    if (resultsScore) resultsScore.textContent = `You scored ${correctCount} out of ${total} (${accuracy}%) - Total: ${score} Pts`;
    if (resultsEvaluation) resultsEvaluation.textContent = evalMessage;

    // Update individual category stats
    const getCatPercent = (key) => {
      const stat = categoryStats[key];
      if (!stat || stat.total === 0) return "100%";
      return `${Math.round((stat.correct / stat.total) * 100)}%`;
    };

    if (resSafety) resSafety.textContent = getCatPercent("safety");
    if (resMetallurgy) resMetallurgy.textContent = getCatPercent("metallurgy");
    if (resGases) resGases.textContent = getCatPercent("gases");
    if (resInspection) resInspection.textContent = getCatPercent("inspection");

    // Reset High Score Submission form for current attempt
    if (saveScoreBtn) {
      saveScoreBtn.disabled = false;
      saveScoreBtn.textContent = "Save High Score";
    }
    if (submitFeedback) {
      submitFeedback.hidden = true;
    }
    if (playerNameInput) {
      try {
        playerNameInput.value = localStorage.getItem(LAST_PLAYER_KEY) || "";
      } catch (err) {}
    }

    renderHighScoresTable();

    if (resultsView) resultsView.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  // High score form submission handler
  if (highScoreForm) {
    highScoreForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawName = playerNameInput ? playerNameInput.value.trim() : "";
      if (!rawName) return;

      const total = quizQuestions.length;
      const accuracyPercent = Math.round((correctCount / total) * 100);
      const dateStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

      let tierBadge = "Apprentice";
      if (accuracyPercent >= 85) tierBadge = "CWI Tier";
      else if (accuracyPercent >= 65) tierBadge = "Master Fabricator";
      else tierBadge = "Journeyman";

      const newRecord = {
        id: "score-" + Date.now(),
        name: rawName,
        score: score,
        accuracy: `${accuracyPercent}% (${correctCount}/${total})`,
        rank: tierBadge,
        date: dateStr,
        timestamp: Date.now(),
      };

      const existingScores = getHighScores();
      existingScores.push(newRecord);
      existingScores.sort((a, b) => b.score - a.score);
      const topScores = existingScores.slice(0, 10);

      saveHighScores(topScores);

      try {
        localStorage.setItem(LAST_PLAYER_KEY, rawName);
      } catch (err) {}

      if (saveScoreBtn) {
        saveScoreBtn.disabled = true;
        saveScoreBtn.textContent = "✓ Score Saved";
      }

      if (submitFeedback) {
        submitFeedback.hidden = false;
        submitFeedback.className = "submit-feedback-msg success";
        submitFeedback.textContent = `High score recorded! You are ranked on the global leaderboard.`;
      }

      renderHighScoresTable(newRecord.id);

      const tableEl = $("#quiz-high-scores-section");
      if (tableEl) {
        tableEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // Reset Leaderboard handler
  if (resetScoresBtn) {
    resetScoresBtn.addEventListener("click", () => {
      if (window.confirm("Reset all high scores to the default benchmark leaderboard?")) {
        try {
          localStorage.removeItem(HIGH_SCORES_KEY);
        } catch (err) {}
        renderHighScoresTable();
        if (submitFeedback) {
          submitFeedback.hidden = false;
          submitFeedback.className = "submit-feedback-msg info";
          submitFeedback.textContent = "Leaderboard reset to default workshop benchmarks.";
          setTimeout(() => {
            if (submitFeedback) submitFeedback.hidden = true;
          }, 3000);
        }
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      currentQuestionIndex = 0;
      score = 0;
      streak = 0;
      maxStreak = 0;
      correctCount = 0;
      Object.keys(categoryStats).forEach((key) => {
        categoryStats[key].correct = 0;
      });
      renderQuestion();
    });
  }

  renderQuestion();
  renderHighScoresTable();
};

/* ==========================================================================
   INTERACTIVE MAP COMPONENT (LEAFLET INTEGRATION)
   ========================================================================== */
const setupInteractiveMap = () => {
  const mapEl = $("#interactive-map");
  const quickCardsContainer = $("#map-quick-cards");
  const filterTabs = document.querySelectorAll(".map-tab");

  if (!mapEl || !quickCardsContainer) return;

  // Center coordinate around Greater Accra / Tema industrial corridor
  const initialCenter = [5.635, -0.08];
  const initialZoom = 11;

  mapInstance = L.map(mapEl, {
    center: initialCenter,
    zoom: initialZoom,
    zoomControl: true,
    scrollWheelZoom: false,
  });

  const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  updateMapTileTheme(currentTheme);

  // Custom Div Icons with pulsating rings
  const createCustomMarker = (loc) => {
    let pinClass = "pin-dti";
    let iconChar = "⚡";
    if (loc.type === "industrial") {
      pinClass = "pin-industrial";
      iconChar = "⚓";
    } else if (loc.type === "field") {
      pinClass = "pin-field";
      iconChar = "🚚";
    }

    const iconHtml = `
      <div class="custom-map-pin ${pinClass}">
        <div class="pin-pulse"></div>
        <div class="pin-core">${iconChar}</div>
      </div>
    `;

    return L.divIcon({
      className: "custom-leaflet-div-icon",
      html: iconHtml,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20],
    });
  };

  const markers = [];

  mapLocations.forEach((loc) => {
    const marker = L.marker(loc.coords, {
      icon: createCustomMarker(loc),
      title: loc.name,
    }).addTo(mapInstance);

    const popupHtml = `
      <div class="map-popup-card">
        <span class="map-popup-badge">${loc.badge}</span>
        <h4 class="map-popup-title">${loc.name}</h4>
        <p class="map-popup-desc"><strong>Location:</strong> ${loc.area}</p>
        <p class="map-popup-desc">${loc.description}</p>
        <div class="map-popup-tags">
          ${loc.capabilities.map((c) => `<span class="map-popup-tag">${c}</span>`).join("")}
        </div>
      </div>
    `;

    marker.bindPopup(popupHtml, { maxWidth: 300 });
    marker.locationData = loc;
    markers.push(marker);
  });

  // Render quick location cards list
  const renderQuickCards = (activeType = "all") => {
    const filtered = activeType === "all" ? mapLocations : mapLocations.filter((l) => l.type === activeType);
    quickCardsContainer.innerHTML = filtered
      .map(
        (loc) => `
        <article class="map-site-card" data-id="${loc.id}" tabindex="0" role="button" aria-label="Zoom to ${loc.name}">
          <span class="site-tag">${loc.badge}</span>
          <h4>${loc.name}</h4>
          <p>${loc.area}</p>
          <small style="color:var(--weld); font-family:Oswald,sans-serif; letter-spacing:0.06em; text-transform:uppercase;">Click to Inspect Bay →</small>
        </article>`
      )
      .join("");

    const cards = quickCardsContainer.querySelectorAll(".map-site-card");
    cards.forEach((card) => {
      const selectSite = () => {
        const id = card.dataset.id;
        const targetLoc = mapLocations.find((l) => l.id === id);
        const targetMarker = markers.find((m) => m.locationData.id === id);

        cards.forEach((c) => c.classList.toggle("is-active", c.dataset.id === id));

        if (targetLoc && targetMarker) {
          mapInstance.flyTo(targetLoc.coords, 14, { duration: 1.2 });
          targetMarker.openPopup();
        }
      };

      card.addEventListener("click", selectSite);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectSite();
        }
      });
    });
  };

  renderQuickCards("all");

  // Filter Tabs Handler
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filterType = tab.dataset.filter;

      markers.forEach((marker) => {
        if (filterType === "all" || marker.locationData.type === filterType) {
          if (!mapInstance.hasLayer(marker)) mapInstance.addLayer(marker);
        } else {
          if (mapInstance.hasLayer(marker)) mapInstance.removeLayer(marker);
        }
      });

      renderQuickCards(filterType);

      if (filterType === "all") {
        mapInstance.flyTo(initialCenter, initialZoom, { duration: 1 });
      } else {
        const visibleMarkers = markers.filter((m) => m.locationData.type === filterType);
        if (visibleMarkers.length === 1) {
          mapInstance.flyTo(visibleMarkers[0].locationData.coords, 13, { duration: 1.2 });
          visibleMarkers[0].openPopup();
        }
      }
    });
  });

  // Handle map resize observer for responsive layout
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      if (mapInstance) mapInstance.invalidateSize();
    });
    ro.observe(mapEl);
  }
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
  const figure = $(".lightbox figure");
  const caption = $(".lightbox figcaption");
  let active = 0;
  let activeVideoEl = null;
  let lastFocusedElement = null;

  const cleanupCurrentMedia = () => {
    if (activeVideoEl) {
      activeVideoEl.pause();
      activeVideoEl.removeAttribute("src");
      activeVideoEl.load();
      if (activeVideoEl.parentNode) {
        activeVideoEl.remove();
      }
      activeVideoEl = null;
    }
  };

  const show = (index) => {
    if (lightbox.hidden) {
      lastFocusedElement = document.activeElement;
    }
    cleanupCurrentMedia();
    active = (index + galleryItems.length) % galleryItems.length;
    const [src, alt, category, isVideo] = galleryItems[active];
    const isVid = isVideoItem(src, isVideo);

    let existingImg = figure.querySelector("img");
    if (!existingImg) {
      existingImg = document.createElement("img");
      figure.insertBefore(existingImg, caption);
    }

    if (isVid) {
      existingImg.style.display = "none";
      existingImg.src = "";
      
      const videoEl = document.createElement("video");
      videoEl.className = "lightbox-video";
      videoEl.controls = true;
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.setAttribute("playsinline", "");
      videoEl.src = src;
      videoEl.setAttribute("aria-label", `Video player: ${alt}`);
      videoEl.setAttribute("title", alt);

      figure.insertBefore(videoEl, caption);
      activeVideoEl = videoEl;

      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    } else {
      existingImg.style.display = "";
      existingImg.src = src;
      existingImg.alt = alt;
    }

    caption.textContent = `${category} - ${alt}`;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    const closeBtn = $(".lightbox-close", lightbox);
    if (closeBtn && document.activeElement !== closeBtn && !lightbox.contains(document.activeElement)) {
      closeBtn.focus();
    }
  };

  const close = () => {
    cleanupCurrentMedia();
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  $("#gallery-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-item");
    if (button) show(Number(button.dataset.index));
  });

  $("#gallery-grid").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const button = event.target.closest(".gallery-item");
      if (button) {
        event.preventDefault();
        show(Number(button.dataset.index));
      }
    }
  });

  $(".lightbox-close").addEventListener("click", close);
  $(".lightbox-prev").addEventListener("click", () => show(active - 1));
  $(".lightbox-next").addEventListener("click", () => show(active + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  window.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(active - 1);
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(active + 1);
      return;
    }

    if (event.key === "Tab") {
      const focusable = lightbox.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), video[controls]'
      );
      const focusableArray = Array.from(focusable).filter(
        (el) => el.offsetParent !== null && !el.disabled
      );
      if (focusableArray.length === 0) return;

      const firstEl = focusableArray[0];
      const lastEl = focusableArray[focusableArray.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === firstEl || !lightbox.contains(document.activeElement)) {
          event.preventDefault();
          lastEl.focus();
        }
      } else {
        if (document.activeElement === lastEl || !lightbox.contains(document.activeElement)) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    }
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
  if (!canvas) return;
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
      const alpha = Math.max(0, Math.min(1, 1 - spark.life / spark.maxLife));
      const sparkRadius = Math.max(0.1, spark.size * alpha);
      ctx.beginPath();
      ctx.fillStyle = `hsla(${spark.hue}, 100%, ${55 + alpha * 20}%, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsla(${spark.hue}, 100%, 60%, ${alpha})`;
      ctx.arc(spark.x, spark.y, sparkRadius, 0, Math.PI * 2);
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

// Initialize application modules
renderNav();
renderContent();
setupNavigation();
setupThemeToggle();
setupQuiz();
setupInteractiveMap();
setupObservers();
setupGallery();
setupForm();
setupSparks();
