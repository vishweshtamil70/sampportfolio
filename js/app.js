/**
 * Main Application Logic for Student Portfolio Software
 * Handles dynamic content rendering, interactive SVG charts, typing effects,
 * filters, modals, scrolls, and light/dark theme toggles.
 */

let portfolioData = null;

// Initialize data from localStorage or default static model
function initializePortfolioState() {
  const localData = localStorage.getItem("student_portfolio_data");
  if (localData) {
    try {
      portfolioData = JSON.parse(localData);
    } catch (e) {
      console.error("Local storage profile corrupted. Reverting to default.", e);
      portfolioData = { ...DEFAULT_PROFILE_DATA };
    }
  } else {
    portfolioData = { ...DEFAULT_PROFILE_DATA };
    localStorage.setItem("student_portfolio_data", JSON.stringify(portfolioData));
  }
}

// Save current active state to localStorage
function saveStateToLocalStorage() {
  localStorage.setItem("student_portfolio_data", JSON.stringify(portfolioData));
}

// ==========================================================================
// TOAST NOTIFICATIONS UTILITY
// ==========================================================================
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container-el");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === "error") icon = '<i class="fa-solid fa-circle-xmark"></i>';
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  // Fade out and remove after 4 seconds
  setTimeout(() => {
    toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ==========================================================================
// CORE DOM RENDERERS
// ==========================================================================

function renderProfileDetails() {
  const prof = portfolioData.profile;
  const acad = portfolioData.academics;
  
  // Set HTML Headers & Titles
  document.title = `${prof.name} | Student Portfolio & CV`;
  document.getElementById("header-logo-text").innerText = `${prof.name.split(" ")[0]}.Dev`;
  document.getElementById("hero-name").innerText = prof.name;
  document.getElementById("hero-bio-short").innerText = prof.bioShort;
  
  // Stats
  document.getElementById("stat-gpa").innerText = acad.overallCgpa;
  document.getElementById("stat-projects").innerText = `${portfolioData.projects.length}+`;
  document.getElementById("stat-certs").innerText = `${portfolioData.certifications.length}+`;
  
  // Avatar & Profile
  document.getElementById("hero-avatar").src = prof.avatar;
  document.getElementById("avatar-name").innerText = prof.name;
  document.getElementById("avatar-role").innerText = prof.title;
  
  // Social Links
  document.getElementById("social-github").href = prof.github;
  document.getElementById("social-linkedin").href = prof.linkedin;
  document.getElementById("social-twitter").href = prof.twitter;
  
  // About Page details
  document.getElementById("about-bio-long").innerText = prof.bio;
  document.getElementById("about-college").innerText = acad.institution;
  document.getElementById("about-degree").innerText = acad.degree;
  document.getElementById("about-email").innerText = prof.email;
  document.getElementById("about-location").innerText = prof.location;
  
  // Contact details
  document.getElementById("contact-card-email").innerText = prof.email;
  document.getElementById("contact-card-phone").innerText = prof.phone;
  document.getElementById("contact-card-location").innerText = prof.location;
  
  // Footer text
  document.getElementById("footer-copyright").innerText = `© ${new Date().getFullYear()} ${prof.name}. Dedicated Student Portfolio.`;
}

function renderAcademicSection() {
  const acad = portfolioData.academics;
  
  document.getElementById("academic-institution").innerText = acad.institution;
  document.getElementById("academic-degree-full").innerText = acad.degree;
  document.getElementById("academic-years").innerText = acad.duration;
  document.getElementById("academic-current-gpa").innerHTML = `${acad.overallCgpa}<span>/${acad.maxCgpa}</span>`;
  document.getElementById("academic-completed-semesters").innerText = acad.semesters.length;
  
  // Render Coursework Chips
  const grid = document.getElementById("academic-courses-grid");
  grid.innerHTML = "";
  acad.courses.forEach(course => {
    const chip = document.createElement("span");
    chip.className = "course-chip";
    chip.innerText = course;
    grid.appendChild(chip);
  });

  // Re-draw SVG CGPA Chart
  renderGPAChart();
}

function renderSkillsSection() {
  // Initially load Technical & Coding Skills
  switchSkillTab("Technical & Coding", document.querySelector(".skills-tab-headers .tab-btn.active"));
}

function switchSkillTab(category, btnEl) {
  // Update Tab Header classes
  document.querySelectorAll(".skills-tab-headers .tab-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  if (btnEl) btnEl.classList.add("active");
  
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = "";
  
  // Filter skills by category
  const filtered = portfolioData.skills.filter(s => s.category === category);
  
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: span 2; text-align: center; color: var(--text-muted);">No skills in this category.</p>`;
    return;
  }
  
  filtered.forEach(skill => {
    const wrapper = document.createElement("div");
    wrapper.className = "skill-bar-wrapper";
    wrapper.innerHTML = `
      <div class="skill-bar-header">
        <span class="skill-bar-name">${skill.name}</span>
        <span class="skill-bar-pct">${skill.score}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" style="width: 0%"></div>
      </div>
    `;
    grid.appendChild(wrapper);
    
    // Animate skills filling up on render
    setTimeout(() => {
      const bar = wrapper.querySelector(".skill-bar-fill");
      if (bar) bar.style.width = `${skill.score}%`;
    }, 100);
  });
}

function renderProjectsSection() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";
  
  const searchKey = document.getElementById("project-search").value.toLowerCase();
  const activeFilter = document.querySelector("#project-filters .filter-btn.active").getAttribute("data-filter");
  
  const filteredProjects = portfolioData.projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchKey) || 
                          proj.description.toLowerCase().includes(searchKey) ||
                          proj.tags.some(t => t.toLowerCase().includes(searchKey));
                          
    const matchesCategory = activeFilter === "all" || proj.category === activeFilter;
    
    return matchesSearch && matchesCategory;
  });
  
  if (filteredProjects.length === 0) {
    grid.innerHTML = `<p style="grid-column: span 3; text-align: center; color: var(--text-muted); padding: 2rem;">No matching projects found.</p>`;
    return;
  }
  
  filteredProjects.forEach(proj => {
    const card = document.createElement("div");
    card.className = "project-card glass-card";
    
    // Build tags string
    const tagsHTML = proj.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("");
    
    card.innerHTML = `
      <div class="project-image-box">
        <img src="${proj.image}" alt="${proj.title}" class="project-img">
        <div class="project-image-overlay">
          <a href="${proj.github}" class="overlay-icon-link" target="_blank" title="View Source Code"><i class="fa-brands fa-github"></i></a>
          <a href="${proj.demo}" class="overlay-icon-link" target="_blank" title="Launch Demo"><i class="fa-solid fa-up-right-from-square"></i></a>
        </div>
      </div>
      <div class="project-details-box">
        <div class="project-tags">${tagsHTML}</div>
        <h3 class="project-card-title">${proj.title}</h3>
        <p class="project-card-desc">${proj.description}</p>
        <span class="project-readmore-btn" onclick="openProjectModal('${proj.id}')">Read Breakdown <i class="fa-solid fa-chevron-right"></i></span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderAchievementsAndCerts() {
  // Render Achievements
  const achList = document.getElementById("achievements-list");
  achList.innerHTML = "";
  
  portfolioData.achievements.forEach(ach => {
    const card = document.createElement("div");
    card.className = "achievement-card glass-card";
    card.innerHTML = `
      <div class="achieve-icon-badge">
        <i class="fa-solid fa-trophy"></i>
      </div>
      <div class="achieve-info">
        <h4>${ach.title}</h4>
        <div class="achieve-meta">${ach.issuer} <span>•</span> ${ach.date}</div>
        <p class="achieve-desc">${ach.description}</p>
      </div>
    `;
    achList.appendChild(card);
  });
  
  // Render Certifications
  const certList = document.getElementById("certifications-list");
  certList.innerHTML = "";
  
  portfolioData.certifications.forEach(cert => {
    const card = document.createElement("div");
    card.className = "achievement-card glass-card";
    card.innerHTML = `
      <div class="achieve-icon-badge" style="color: var(--secondary); background: rgba(var(--secondary-rgb), 0.1);">
        <i class="fa-solid fa-award"></i>
      </div>
      <div class="achieve-info">
        <h4>${cert.name}</h4>
        <div class="achieve-meta">${cert.issuer} <span>•</span> ${cert.date}</div>
        <p class="achieve-desc" style="font-family: var(--font-mono); font-size: 0.8rem;">Credential: ${cert.credentialId}</p>
        <a href="${cert.link}" target="_blank" class="project-readmore-btn" style="margin-top: 0.4rem; color: var(--secondary);">Verify Credential <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i></a>
      </div>
    `;
    certList.appendChild(card);
  });
}

function renderResumeSection() {
  const res = portfolioData.resume;
  const prof = portfolioData.profile;
  const acad = portfolioData.academics;
  
  // Header details on resume paper
  document.getElementById("resume-name").innerText = prof.name;
  document.getElementById("resume-title").innerText = prof.title;
  document.getElementById("resume-email").innerHTML = `<i class="fa-solid fa-envelope"></i> ${prof.email}`;
  document.getElementById("resume-phone").innerHTML = `<i class="fa-solid fa-phone"></i> ${prof.phone}`;
  document.getElementById("resume-location").innerHTML = `<i class="fa-solid fa-location-dot"></i> ${prof.location}`;
  
  // School details on resume paper
  document.getElementById("resume-school").innerText = acad.institution;
  document.getElementById("resume-school-degree").innerText = acad.degree;
  document.getElementById("resume-school-years").innerText = acad.duration;
  document.getElementById("resume-school-gpa").innerText = `GPA: ${acad.overallCgpa} / ${acad.maxCgpa}`;
  
  // Professional Experience
  const expStack = document.getElementById("resume-experience-stack");
  expStack.innerHTML = "";
  
  res.experience.forEach(exp => {
    const item = document.createElement("div");
    item.className = "resume-paper-item";
    item.innerHTML = `
      <div class="resume-paper-item-header">
        <span>${exp.role}</span>
        <span class="duration">${exp.duration}</span>
      </div>
      <div class="resume-paper-item-header" style="font-weight: 500; font-size: 0.88rem; margin-top: 0.1rem; color: #475569;">
        <span>${exp.company}</span>
      </div>
      <p class="resume-paper-item-desc">${exp.description}</p>
    `;
    expStack.appendChild(item);
  });
  
  // Extracurricular Activities
  const actStack = document.getElementById("resume-activities-stack");
  actStack.innerHTML = "";
  
  res.activities.forEach(act => {
    const item = document.createElement("div");
    item.className = "resume-paper-item";
    item.innerHTML = `
      <div class="resume-paper-item-header">
        <span>${act.role}</span>
        <span class="duration">${act.duration}</span>
      </div>
      <div class="resume-paper-item-header" style="font-weight: 500; font-size: 0.88rem; margin-top: 0.1rem; color: #475569;">
        <span>${act.organization}</span>
      </div>
      <p class="resume-paper-item-desc">${act.description}</p>
    `;
    actStack.appendChild(item);
  });
  
  // Skills string summaries on paper
  const skillsTextDiv = document.getElementById("resume-skills-text");
  const groupedSkills = {};
  
  portfolioData.skills.forEach(s => {
    if (!groupedSkills[s.category]) groupedSkills[s.category] = [];
    groupedSkills[s.category].push(s.name);
  });
  
  let skillsHTML = "";
  for (let cat in groupedSkills) {
    skillsHTML += `<p style="margin-bottom: 0.4rem;"><strong>${cat}:</strong> ${groupedSkills[cat].join(", ")}</p>`;
  }
  skillsTextDiv.innerHTML = skillsHTML;
}

// ==========================================================================
// DYNAMIC SVG GPA LINE CHART PLOTTER (LIBRARY-FREE ENGINE)
// ==========================================================================
function renderGPAChart() {
  const svg = document.getElementById("gpa-chart");
  if (!svg) return;
  
  svg.innerHTML = ""; // Clear
  
  const semesters = portfolioData.academics.semesters;
  if (!semesters || semesters.length === 0) return;
  
  const svgWidth = 500;
  const svgHeight = 250;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;
  
  const plotWidth = svgWidth - paddingLeft - paddingRight;
  const plotHeight = svgHeight - paddingTop - paddingBottom;
  
  // Define GPA bounds (minimum GPA, maximum GPA is 4.0)
  const gpaMin = 3.0;
  const gpaMax = 4.0;
  
  function getX(index) {
    if (semesters.length <= 1) return paddingLeft + plotWidth / 2;
    return paddingLeft + index * (plotWidth / (semesters.length - 1));
  }
  
  function getY(gpa) {
    const clampedGpa = Math.max(gpaMin, Math.min(gpaMax, gpa));
    const pct = (clampedGpa - gpaMin) / (gpaMax - gpaMin);
    return paddingTop + plotHeight * (1 - pct); // invert coordinate system
  }
  
  // 1. Render Background Horizontal Grid Lines
  const gridGPAs = [3.0, 3.5, 4.0];
  gridGPAs.forEach(gpaVal => {
    const yVal = getY(gpaVal);
    
    // Line path
    const gridLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    gridLine.setAttribute("x1", paddingLeft);
    gridLine.setAttribute("y1", yVal);
    gridLine.setAttribute("x2", svgWidth - paddingRight);
    gridLine.setAttribute("y2", yVal);
    gridLine.setAttribute("stroke", "var(--border-color)");
    gridLine.setAttribute("stroke-dasharray", "4,4");
    svg.appendChild(gridLine);
    
    // Label Y-axis
    const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    textLabel.setAttribute("x", paddingLeft - 10);
    textLabel.setAttribute("y", yVal + 4);
    textLabel.setAttribute("text-anchor", "end");
    textLabel.setAttribute("fill", "var(--text-muted)");
    textLabel.setAttribute("font-size", "10px");
    textLabel.setAttribute("font-family", "var(--font-mono)");
    textLabel.textContent = gpaVal.toFixed(1);
    svg.appendChild(textLabel);
  });
  
  // 2. Add SVG Definitions for gradients and shadows
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  
  // CGPA Area Gradient
  const areaGrad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
  areaGrad.setAttribute("id", "cgpa-area-grad");
  areaGrad.setAttribute("x1", "0");
  areaGrad.setAttribute("y1", "0");
  areaGrad.setAttribute("x2", "0");
  areaGrad.setAttribute("y2", "1");
  areaGrad.innerHTML = `
    <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.25"/>
    <stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/>
  `;
  defs.appendChild(areaGrad);
  svg.appendChild(defs);
  
  // 3. Construct GPA & CGPA Path Coordinates
  let gpaPoints = "";
  let cgpaPoints = "";
  let areaPoints = `M ${getX(0)} ${paddingTop + plotHeight} `;
  
  semesters.forEach((sem, idx) => {
    const x = getX(idx);
    const yGpa = getY(sem.gpa);
    const yCgpa = getY(sem.cgpa);
    
    const cmd = idx === 0 ? "M" : "L";
    gpaPoints += `${cmd} ${x} ${yGpa} `;
    cgpaPoints += `${cmd} ${x} ${yCgpa} `;
    areaPoints += `L ${x} ${yCgpa} `;
  });
  
  areaPoints += `L ${getX(semesters.length - 1)} ${paddingTop + plotHeight} Z`;
  
  // 4. Render CGPA Area Overlay
  if (semesters.length > 0) {
    const areaPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    areaPath.setAttribute("d", areaPoints);
    areaPath.setAttribute("fill", "url(#cgpa-area-grad)");
    svg.appendChild(areaPath);
  }
  
  // 5. Draw Semester GPA Line Path (dotted, thin secondary)
  const gpaLinePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  gpaLinePath.setAttribute("d", gpaPoints);
  gpaLinePath.setAttribute("fill", "none");
  gpaLinePath.setAttribute("stroke", "var(--secondary)");
  gpaLinePath.setAttribute("stroke-width", "1.5");
  gpaLinePath.setAttribute("stroke-dasharray", "4,3");
  svg.appendChild(gpaLinePath);
  
  // 6. Draw CGPA Line Path (solid, thick primary)
  const cgpaLinePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  cgpaLinePath.setAttribute("d", cgpaPoints);
  cgpaLinePath.setAttribute("fill", "none");
  cgpaLinePath.setAttribute("stroke", "var(--primary)");
  cgpaLinePath.setAttribute("stroke-width", "3");
  svg.appendChild(cgpaLinePath);
  
  // 7. Render Coordinate Node Dots & Interactive Tooltips
  semesters.forEach((sem, idx) => {
    const x = getX(idx);
    const yGpa = getY(sem.gpa);
    const yCgpa = getY(sem.cgpa);
    
    // Label X-axis with semester tag
    const semLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    semLabel.setAttribute("x", x);
    semLabel.setAttribute("y", svgHeight - paddingBottom + 18);
    semLabel.setAttribute("text-anchor", "middle");
    semLabel.setAttribute("fill", "var(--text-secondary)");
    semLabel.setAttribute("font-size", "10px");
    semLabel.setAttribute("font-weight", "600");
    semLabel.textContent = sem.semester;
    svg.appendChild(semLabel);
    
    // CGPA Point Dot
    const cgpaDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cgpaDot.setAttribute("cx", x);
    cgpaDot.setAttribute("cy", yCgpa);
    cgpaDot.setAttribute("r", "5");
    cgpaDot.setAttribute("fill", "var(--primary)");
    cgpaDot.setAttribute("stroke", "var(--bg-color)");
    cgpaDot.setAttribute("stroke-width", "2");
    cgpaDot.style.cursor = "pointer";
    cgpaDot.style.transition = "transform var(--transition-fast)";
    svg.appendChild(cgpaDot);
    
    // Interactive trigger zone
    const trigger = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    trigger.setAttribute("cx", x);
    trigger.setAttribute("cy", yCgpa);
    trigger.setAttribute("r", "16");
    trigger.setAttribute("fill", "transparent");
    trigger.style.cursor = "pointer";
    
    // Hover interactions
    trigger.addEventListener("mouseenter", () => {
      cgpaDot.setAttribute("r", "7");
      showChartTooltip(sem, x, yCgpa);
    });
    
    trigger.addEventListener("mouseleave", () => {
      cgpaDot.setAttribute("r", "5");
      hideChartTooltip();
    });
    
    svg.appendChild(trigger);
  });
}

function showChartTooltip(semesterData, xCoord, yCoord) {
  const tooltip = document.getElementById("chart-tooltip");
  if (!tooltip) return;
  
  tooltip.querySelector(".tooltip-sem").innerText = semesterData.semester;
  tooltip.querySelector(".tooltip-gpa").innerText = `GPA: ${semesterData.gpa.toFixed(2)}`;
  tooltip.querySelector(".tooltip-cgpa").innerText = `CGPA: ${semesterData.cgpa.toFixed(2)}`;
  
  tooltip.style.left = `${xCoord}px`;
  tooltip.style.top = `${yCoord}px`;
  tooltip.style.opacity = "1";
  tooltip.style.transform = "translate(-50%, -115%) scale(1)";
}

function hideChartTooltip() {
  const tooltip = document.getElementById("chart-tooltip");
  if (tooltip) {
    tooltip.style.opacity = "0";
    tooltip.style.transform = "translate(-50%, -100%) scale(0.9)";
  }
}

// ==========================================================================
// DETAILED MODAL VIEW
// ==========================================================================
function openProjectModal(projectId) {
  const proj = portfolioData.projects.find(p => p.id === projectId);
  if (!proj) return;
  
  document.getElementById("modal-project-img").src = proj.image;
  document.getElementById("modal-project-title").innerText = proj.title;
  document.getElementById("modal-project-long-desc").innerText = proj.longDescription || proj.description;
  
  // Render tags in modal
  const tagsDiv = document.getElementById("modal-project-tags");
  tagsDiv.innerHTML = proj.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
  
  document.getElementById("modal-github-link").href = proj.github;
  document.getElementById("modal-demo-link").href = proj.demo;
  
  // Display Modal
  document.getElementById("project-detail-modal").classList.add("active");
}

function closeProjectModal() {
  document.getElementById("project-detail-modal").classList.remove("active");
}

// ==========================================================================
// RESUME CUSTOMIZERS & UTILITIES
// ==========================================================================
function printResume() {
  window.print();
}

function exportResumePDF() {
  showToast("Readying printable PDF template! Use Ctrl+P to save as PDF in print view.", "success");
  setTimeout(() => window.print(), 1000);
}

function changeResumeAccent(hexColor) {
  const root = document.getElementById("resume-paper-canvas");
  if (root) {
    root.style.setProperty("--primary", hexColor);
  }
}

function changeResumeFont(fontFamily) {
  const root = document.getElementById("resume-paper-canvas");
  if (root) {
    root.style.fontFamily = fontFamily;
  }
}

// ==========================================================================
// DYNAMIC TYPING ANIMATION ENGINE
// ==========================================================================
function runHeroTypingAnimation() {
  const typingText = document.getElementById("typing-text");
  if (!typingText) return;
  
  const roles = [
    portfolioData.profile.title,
    "Full-Stack Web Developer",
    "Computer Science Senior Student",
    "Machine Learning Enthusiast"
  ];
  
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 100;
  
  function type() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      typingText.innerText = currentRole.substring(0, charIdx - 1);
      charIdx--;
      delay = 50;
    } else {
      typingText.innerText = currentRole.substring(0, charIdx + 1);
      charIdx++;
      delay = 120;
    }
    
    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      delay = 2000; // Pause at end of word
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 500; // Pause before typing next word
    }
    
    setTimeout(type, delay);
  }
  
  type();
}

// ==========================================================================
// CORE UI EVENT LISTENERS
// ==========================================================================
function handleContactSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById("cnt-name").value;
  const email = document.getElementById("cnt-email").value;
  const subject = document.getElementById("cnt-subject").value;
  const message = document.getElementById("cnt-message").value;
  
  // Mock form submission triggers beautiful Toast output
  showToast(`Thank you, ${name}! Your query regarding "${subject}" was transmitted successfully!`, "success");
  
  // Clear inputs
  document.getElementById("contact-form-el").reset();
}

// Scroll Spy & Sticky Navbar highlighting
function handleNavbarScrolling() {
  const navbar = document.querySelector(".navbar");
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");
  
  const scrollPos = window.scrollY;
  
  // Sticky Navbar class
  if (scrollPos > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  
  // Highlight active section links
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// Toggle Light/Dark mode state
function setupThemeToggleButton() {
  const btn = document.getElementById("theme-toggle-btn");
  if (!btn) return;
  
  const isLight = localStorage.getItem("theme_mode") === "light";
  if (isLight) {
    document.documentElement.classList.add("light-mode");
    btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    document.documentElement.classList.remove("light-mode");
    btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
  
  btn.addEventListener("click", () => {
    const root = document.documentElement;
    root.classList.toggle("light-mode");
    const activeLight = root.classList.contains("light-mode");
    
    localStorage.setItem("theme_mode", activeLight ? "light" : "dark");
    btn.innerHTML = activeLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    
    showToast(`Switched to ${activeLight ? 'Light' : 'Dark'} visual mode`, "success");
    
    // Redraw GPA line graph to align coordinate labels with text colors
    renderGPAChart();
  });
}

// Mobile Navbar Hamburger Menus Toggle
function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("nav-menu");
  
  if (!toggleBtn || !menu) return;
  
  toggleBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
    const isActive = menu.classList.contains("active");
    toggleBtn.innerHTML = isActive ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  
  // Close menu on link click
  document.querySelectorAll(".nav-menu .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
      toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

// ==========================================================================
// ENTRY INITS
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
  initializePortfolioState();
  
  // Bind dynamic visual models
  renderProfileDetails();
  renderAcademicSection();
  renderSkillsSection();
  renderProjectsSection();
  renderAchievementsAndCerts();
  renderResumeSection();
  
  // Bind Event Triggers
  setupThemeToggleButton();
  setupMobileMenu();
  runHeroTypingAnimation();
  
  // Apply visual custom parameters from database
  if (portfolioData.customization) {
    const cust = portfolioData.customization;
    document.documentElement.setAttribute("data-theme", cust.theme);
    document.documentElement.style.setProperty("--primary", cust.accentColor);
    document.documentElement.style.setProperty("--glass-blur", `${cust.glassmorphism}px`);
    document.documentElement.style.setProperty("--font-active", `var(--font-${cust.font})`);
  }
  
  // Connect Filters & Modals
  document.querySelectorAll("#project-filters .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#project-filters .filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjectsSection();
    });
  });
  
  document.getElementById("project-search").addEventListener("keyup", renderProjectsSection);
  document.getElementById("modal-close-trigger").addEventListener("click", closeProjectModal);
  
  window.addEventListener("scroll", handleNavbarScrolling);
});
