// =========================================================
// PROJECT DATA REPOSITORY
// Add or update your projects here; cards and modals update automatically.
// =========================================================
const PROJECTS = [
  {
    id: "auto-net-scanner",
    title: "Automated Network Scanning & Recon Tool",
    category: "automation",
    categoryLabel: "Security Automation // Python + Nmap",
    status: "In Progress",
    statusClass: "badge-active",
    shortSummary:
      "A Python-driven reconnaissance CLI wrapper around Nmap that automates host discovery, multi-stage port scanning, service enumeration, and structured reporting.",
    objectivePreview:
      "Eliminate repetitive manual scan flags and convert raw terminal output into clean, prioritized vulnerability assessment reports.",
    tools: ["Python 3", "Nmap", "Kali Linux", "Subprocess / XML Parsing", "CLI"],
    details: {
      whatWasIt:
        "A modular command-line reconnaissance utility built in Python that orchestrates Nmap scanning profiles—ranging from fast host discovery to deep service version detection and NSE script enumeration.",
      whyBuilt:
        "During hands-on lab assessments, running sequential Nmap scans and manually formatting findings into readable notes consumed significant time. I built this tool to standardize enumeration and enforce consistent reporting.",
      objective:
        "Automate end-to-end target enumeration (live host detection, TCP port scanning, banner/service identification) and export findings into structured, recruiter- and analyst-friendly summaries.",
      toolsUsed: [
        "Python 3 (orchestration, argument parsing, output formatting)",
        "Nmap & Nmap Scripting Engine (NSE)",
        "Kali Linux environment for live lab validation"
      ],
      whatIDid: [
        "Designed a multi-phase scanning workflow separating fast discovery sweeps from targeted service enumeration.",
        "Integrated Python subprocess handling to execute Nmap profiles cleanly and parse scan results programmatically.",
        "Built structured report generation to highlight open ports, detected service versions, and potential enumeration entry points."
      ],
      skillsDeveloped: [
        "Python security tool scripting",
        "Network protocol & port enumeration",
        "Scan optimization & noise reduction",
        "Technical report structuring"
      ],
      outcome:
        "Working prototype actively tested against isolated TryHackMe and local virtual lab targets, reducing initial reconnaissance setup time and standardizing output documentation.",
      realWorldRelevance:
        "Security analysts and penetration testers rely on repeatable reconnaissance pipelines to maintain consistent coverage across large IP ranges and avoid missing exposed services under tight assessment timelines.",
      evidenceText:
        "Source code structure, sample terminal execution logs, and generated scan reports ready to be linked via GitHub.",
      artifacts: [
        { label: "GitHub Repository [Add Repo URL]", href: "#placeholder-github-scanner" },
        { label: "Terminal Output Screenshots [Add Image Link]", href: "#placeholder-screenshots-scanner" },
        { label: "Architecture & Usage Docs [Add README Link]", href: "#placeholder-docs-scanner" },
        { label: "Sample Scan Report [Add Demo Output]", href: "#placeholder-demo-scanner" }
      ]
    }
  },
  {
    id: "web-vuln-assessment",
    title: "Web Application Attack Surface & Burp Suite Lab Portfolio",
    category: "appsec",
    categoryLabel: "Web Application Security // OWASP Testing",
    status: "Documented Case Studies",
    statusClass: "badge-completed",
    shortSummary:
      "Structured offensive assessments across vulnerable web applications using Burp Suite to intercept, modify, and exploit authentication and access-control flaws.",
    objectivePreview:
      "Identify, validate, and document high-impact OWASP web vulnerabilities through manual HTTP traffic manipulation.",
    tools: ["Burp Suite", "Kali Linux", "OWASP Methodology", "HTTP/S Analysis"],
    details: {
      whatWasIt:
        "A collection of structured web penetration testing case studies conducted across intentionally vulnerable web applications in isolated TryHackMe environments.",
      whyBuilt:
        "Automated web scanners frequently miss business-logic and access-control vulnerabilities. I created these documented assessments to sharpen manual HTTP traffic analysis and remediation reporting.",
      objective:
        "Map client-server trust boundaries, intercept session requests, test common web attack vectors, and produce clear reproduction steps.",
      toolsUsed: [
        "Burp Suite (Proxy, Repeater, Intruder)",
        "Browser Developer Tools & cURL",
        "Kali Linux"
      ],
      whatIDid: [
        "Intercepted and modified GET/POST parameters to test for Insecure Direct Object References (IDOR) and broken authentication.",
        "Tested input handling across search, login, and profile endpoints for Cross-Site Scripting (XSS) and injection behavior.",
        "Documented step-by-step proof-of-concept payloads alongside root-cause remediation guidance."
      ],
      skillsDeveloped: [
        "HTTP/S request & response manipulation",
        "Session & cookie security analysis",
        "Manual vulnerability verification",
        "Clear vulnerability write-up authoring"
      ],
      outcome:
        "Completed end-to-end exploitation across multiple web challenge targets, including full-scope e-commerce lab environments.",
      realWorldRelevance:
        "Modern organizations expose critical business logic over web APIs; manual verification with proxy tools like Burp Suite is essential for validating real exploitability and eliminating false positives.",
      evidenceText:
        "Verified via TryHackMe room completions (SHOEB07) with redacted methodology write-ups prepared for publication.",
      artifacts: [
        { label: "Write-Up Repository [Add GitHub Link]", href: "#placeholder-writeups-web" },
        { label: "Burp Repeater Screenshots [Add Link]", href: "#placeholder-screenshots-web" },
        { label: "TryHackMe Profile Evidence", href: "https://tryhackme.com/p/SHOEB07", external: true }
      ]
    }
  },
  {
    id: "ai-security-automation-lab",
    title: "AI Security & Prompt Injection Testing Sandbox",
    category: "aisec",
    categoryLabel: "AI Security // Adversarial Testing & Automation",
    status: "Active Research",
    statusClass: "badge-active",
    shortSummary:
      "Hands-on security evaluation exploring LLM prompt injection, system-prompt leakage, and automated security workflow integration.",
    objectivePreview:
      "Analyze how AI-integrated applications fail under adversarial inputs and build repeatable test cases for AI security auditing.",
    tools: ["Python", "AI Security Labs", "Prompt Testing", "API Security"],
    details: {
      whatWasIt:
        "An active learning and experimentation track focused on offensive testing of AI-powered applications, combining TryHackMe AI security modules with custom Python test scripts.",
      whyBuilt:
        "As organizations rapidly deploy LLM-driven assistants and automated agents, traditional perimeter defenses do not catch prompt-level manipulation or insecure tool-calling.",
      objective:
        "Understand adversarial prompt patterns, evaluate guardrail bypass techniques, and explore safe AI-assisted security automation.",
      toolsUsed: [
        "TryHackMe AI Security Environment",
        "Python scripting for structured test prompts",
        "API request inspection tools"
      ],
      whatIDid: [
        "Tested direct and indirect prompt injection scenarios in controlled lab environments.",
        "Analyzed how improper separation between system instructions and untrusted user input leads to data or instruction leakage.",
        "Documented defensive mitigation patterns including input sanitization, privilege separation, and output validation."
      ],
      skillsDeveloped: [
        "AI / LLM threat modeling",
        "Adversarial prompt crafting & testing",
        "Security automation design",
        "Emerging threat research"
      ],
      outcome:
        "Built a structured catalog of AI vulnerability test cases and mitigation notes as part of my long-term specialization in AI Security.",
      realWorldRelevance:
        "Enterprises integrating AI agents into internal workflows face novel injection and data-exfiltration risks that require security engineers fluent in both classic AppSec and AI behavior.",
      evidenceText:
        "Active progress tracked on TryHackMe AI Security coursework with research notes queued for GitHub publication.",
      artifacts: [
        { label: "Research Notes Repo [Add GitHub Link]", href: "#placeholder-github-aisec" },
        { label: "Test Case Matrix [Add Docs Link]", href: "#placeholder-docs-aisec" },
        { label: "TryHackMe Learning Track", href: "https://tryhackme.com/p/SHOEB07", external: true }
      ]
    }
  }
];

// =========================================================
// RENDER PROJECT CARDS
// =========================================================
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card card" data-id="${project.id}" tabindex="0" role="button" aria-label="Inspect project: ${project.title}">
        <div>
          <div class="project-card-top">
            <span class="status-badge ${project.statusClass}">${project.status}</span>
            <span class="mono-text">${project.categoryLabel.split("//")[0].trim()}</span>
          </div>
          <h3>${project.title}</h3>
          <p class="project-summary">${project.shortSummary}</p>
          <div class="project-objective-preview">
            <strong>Objective:</strong> ${project.objectivePreview}
          </div>
        </div>

        <div>
          <div class="tech-stack-row">
            ${project.tools.map((tool) => `<span class="tech-pill">${tool}</span>`).join("")}
          </div>
          <div class="project-card-footer">
            <span>Inspect Full Case Study &amp; Evidence</span>
            <span>&rarr;</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.id);
      }
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// =========================================================
// PROJECT DETAIL MODAL LOGIC
// =========================================================
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const d = project.details;
  modalCategory.textContent = `${project.categoryLabel}  •  ${project.status}`;
  modalTitle.textContent = project.title;

  modalBody.innerHTML = `
    <div class="modal-two-col">
      <div class="modal-section-block">
        <h4>1. What Was The Project?</h4>
        <p>${d.whatWasIt}</p>
      </div>
      <div class="modal-section-block">
        <h4>2. Why Did I Build / Do It?</h4>
        <p>${d.whyBuilt}</p>
      </div>
    </div>

    <div class="modal-section-block">
      <h4>3. Core Objective</h4>
      <p>${d.objective}</p>
    </div>

    <div class="modal-two-col">
      <div class="modal-section-block">
        <h4>4. Tools &amp; Technologies Used</h4>
        <ul>
          ${d.toolsUsed.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="modal-section-block">
        <h4>5. Skills Developed</h4>
        <ul>
          ${d.skillsDeveloped.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="modal-section-block">
      <h4>6. Execution — What I Actually Did</h4>
      <ul>
        ${d.whatIDid.map((step) => `<li>${step}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-two-col">
      <div class="modal-section-block">
        <h4>7. Outcome</h4>
        <p>${d.outcome}</p>
      </div>
      <div class="modal-section-block">
        <h4>8. Real-World Relevance</h4>
        <p>${d.realWorldRelevance}</p>
      </div>
    </div>

    <div class="modal-section-block">
      <h4>9. Evidence &amp; Artifacts</h4>
      <p>${d.evidenceText}</p>
      <div class="artifact-actions">
        ${d.artifacts
          .map((art) =>
            art.external
              ? `<a href="${art.href}" target="_blank" rel="noopener noreferrer" class="artifact-btn">${art.label} &nearr;</a>`
              : `<a href="${art.href}" class="artifact-btn" onclick="event.preventDefault(); alert('Placeholder link: Replace this URL in script.js with your live repository, screenshot, or write-up link.');">${art.label}</a>`
          )
          .join("")}
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeProjectModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProjectModal();
  }
});

// =========================================================
// MOBILE NAVIGATION & COPY EMAIL UTILITY
// =========================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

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

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("shoebsayyed1511@gmail.com").then(() => {
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });
  });
}

// Initial render
renderProjects("all");
