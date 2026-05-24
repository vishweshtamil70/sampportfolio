/**
 * Local CMS Administrative Panel Logic for Student Portfolio Software
 * Manages form bindings, localStorage sync, JSON import/export,
 * theme customization sliders, and live portfolio re-rendering hooks.
 */

// Global administrative panel reference state
let activeAdminTab = "tab-profile";

// Open Administrative Panel drawer
function openAdminDrawer() {
  document.getElementById("admin-panel").classList.add("active");
  populateAdminFields();
  showToast("Portfolio Software Dashboard opened.", "success");
}

// Close Administrative Panel drawer
function closeAdminDrawer() {
  document.getElementById("admin-panel").classList.remove("active");
}

// Switch between tab sections in dashboard
function setupAdminTabs() {
  document.querySelectorAll(".admin-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));
      
      btn.classList.add("active");
      const tabId = btn.getAttribute("data-tab");
      document.getElementById(tabId).classList.add("active");
      activeAdminTab = tabId;
    });
  });
}

// ==========================================================================
// POPULATE ADMIN FORMS FROM CURRENT STATE DATA
// ==========================================================================
function populateAdminFields() {
  if (!portfolioData) return;
  
  const prof = portfolioData.profile;
  const acad = portfolioData.academics;
  const cust = portfolioData.customization;
  
  // 1. Profile Bio Inputs
  document.getElementById("adm-name").value = prof.name;
  document.getElementById("adm-title").value = prof.title;
  document.getElementById("adm-subtitle").value = prof.subtitle || "";
  document.getElementById("adm-avatar").value = prof.avatar;
  document.getElementById("adm-bio-short").value = prof.bioShort;
  document.getElementById("adm-bio-long").value = prof.bio;
  document.getElementById("adm-email").value = prof.email;
  document.getElementById("adm-phone").value = prof.phone;
  document.getElementById("adm-location").value = prof.location;
  document.getElementById("adm-github").value = prof.github;
  document.getElementById("adm-linkedin").value = prof.linkedin;
  
  // 2. Academics Inputs
  document.getElementById("adm-school").value = acad.institution;
  document.getElementById("adm-degree").value = acad.degree;
  document.getElementById("adm-school-years").value = acad.duration;
  document.getElementById("adm-gpa").value = acad.overallCgpa;
  document.getElementById("adm-courses").value = acad.courses.join(", ");
  
  renderAdminSemesterRows();
  
  // 3. Skills Listing Manager
  renderAdminSkillsList();
  
  // 4. Projects Listing Manager
  renderAdminProjectsList();
  
  // 5. Honors & Certifications Lists
  renderAdminAchievementsList();
  renderAdminCertificationsList();
  
  // 6. Visual Customizer
  document.getElementById("adm-accent-color").value = cust.accentColor;
  document.getElementById("adm-glass-blur").value = cust.glassmorphism;
  document.getElementById("glass-blur-lbl").innerText = `${cust.glassmorphism}px`;
  document.getElementById("adm-font-family").value = cust.font;
  
  // Activate preset palette circle active class
  document.querySelectorAll(".color-preset-circle").forEach(circle => {
    circle.classList.remove("active");
    if (circle.getAttribute("data-theme-name") === cust.theme) {
      circle.classList.add("active");
    }
  });
}

// ==========================================================================
// RENDER DYNAMIC LISTINGS IN ADMIN DRAWER
// ==========================================================================

// Semester GPA Table rows builder
function renderAdminSemesterRows() {
  const container = document.getElementById("admin-semesters-list");
  container.innerHTML = "";
  
  portfolioData.academics.semesters.forEach((sem, idx) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.style.display = "flex";
    row.style.gap = "0.5rem";
    row.style.alignItems = "center";
    
    row.innerHTML = `
      <span style="font-weight:600; font-size:0.85rem; min-width:60px;">${sem.semester}</span>
      <input type="number" step="0.01" max="4" min="0" class="admin-form-control sem-gpa-val" style="padding:0.3rem;" value="${sem.gpa}" placeholder="GPA" title="Semester GPA">
      <input type="number" step="0.01" max="4" min="0" class="admin-form-control sem-cgpa-val" style="padding:0.3rem;" value="${sem.cgpa}" placeholder="CGPA" title="Cumulative GPA">
      <button class="admin-list-btn admin-list-btn-danger" onclick="removeSemesterRow(${idx})" title="Remove Semester"><i class="fa-solid fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function addNewSemesterRow() {
  const sems = portfolioData.academics.semesters;
  const nextNum = sems.length + 1;
  
  // Add sem object with default values
  sems.push({
    semester: `Sem ${nextNum}`,
    gpa: 4.0,
    cgpa: 4.0
  });
  
  renderAdminSemesterRows();
  showToast(`Added Semester ${nextNum} input row.`, "success");
}

function removeSemesterRow(index) {
  portfolioData.academics.semesters.splice(index, 1);
  renderAdminSemesterRows();
}

// Skills List builder
function renderAdminSkillsList() {
  const container = document.getElementById("admin-skills-list");
  container.innerHTML = "";
  
  portfolioData.skills.forEach((skill, idx) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <span style="font-weight:600;">${skill.name}</span>
        <span style="color:var(--text-muted); font-size:0.75rem; margin-left:0.4rem;">(${skill.category} - ${skill.score}%)</span>
      </div>
      <button class="admin-list-btn admin-list-btn-danger" onclick="removeSkill(${idx})"><i class="fa-solid fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function addNewSkill() {
  const name = document.getElementById("new-skill-name").value.trim();
  const category = document.getElementById("new-skill-cat").value;
  const score = parseInt(document.getElementById("new-skill-score").value);
  
  if (!name) {
    showToast("Please input a valid skill designation.", "error");
    return;
  }
  
  portfolioData.skills.push({ name, category, score });
  
  // Reset fields
  document.getElementById("new-skill-name").value = "";
  document.getElementById("new-skill-score").value = "85";
  
  renderAdminSkillsList();
  showToast(`Appended skill: "${name}"`, "success");
}

function removeSkill(index) {
  const removedName = portfolioData.skills[index].name;
  portfolioData.skills.splice(index, 1);
  renderAdminSkillsList();
  showToast(`Removed skill: "${removedName}"`, "success");
}

// Projects List builder
function renderAdminProjectsList() {
  const container = document.getElementById("admin-projects-list");
  container.innerHTML = "";
  
  portfolioData.projects.forEach((proj, idx) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <span style="font-weight:600;">${proj.title}</span>
        <span style="color:var(--text-muted); font-size:0.75rem; margin-left:0.4rem;">(${proj.category})</span>
      </div>
      <button class="admin-list-btn admin-list-btn-danger" onclick="removeProject(${idx})"><i class="fa-solid fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function addNewProject() {
  const title = document.getElementById("new-proj-title").value.trim();
  const category = document.getElementById("new-proj-cat").value;
  const description = document.getElementById("new-proj-desc").value.trim();
  const longDescription = document.getElementById("new-proj-long").value.trim();
  const tagString = document.getElementById("new-proj-tags").value.trim();
  const image = document.getElementById("new-proj-image").value.trim() || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";
  const github = document.getElementById("new-proj-github").value.trim() || "https://github.com";
  const demo = document.getElementById("new-proj-demo").value.trim() || "https://demo.com";
  
  if (!title || !description) {
    showToast("Title and card descriptions are required fields.", "error");
    return;
  }
  
  const tags = tagString ? tagString.split(",").map(t => t.trim()) : ["Web Dev"];
  const id = `proj-${Date.now()}`;
  
  portfolioData.projects.push({
    id, title, category, description, longDescription, tags, image, github, demo
  });
  
  // Clear inputs
  document.getElementById("new-proj-title").value = "";
  document.getElementById("new-proj-desc").value = "";
  document.getElementById("new-proj-long").value = "";
  document.getElementById("new-proj-tags").value = "";
  document.getElementById("new-proj-image").value = "";
  document.getElementById("new-proj-github").value = "";
  document.getElementById("new-proj-demo").value = "";
  
  renderAdminProjectsList();
  showToast(`Created project card: "${title}"`, "success");
}

function removeProject(index) {
  const title = portfolioData.projects[index].title;
  portfolioData.projects.splice(index, 1);
  renderAdminProjectsList();
  showToast(`Removed project card: "${title}"`, "success");
}

// Achievements list builder
function renderAdminAchievementsList() {
  const container = document.getElementById("admin-achievements-list");
  container.innerHTML = "";
  
  portfolioData.achievements.forEach((ach, idx) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <span style="font-weight:600; font-size:0.8rem;">${ach.title}</span>
      </div>
      <button class="admin-list-btn admin-list-btn-danger" onclick="removeAchievement(${idx})"><i class="fa-solid fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function addNewAchievement() {
  const title = document.getElementById("new-ach-title").value.trim();
  const issuer = document.getElementById("new-ach-issuer").value.trim();
  const date = document.getElementById("new-ach-date").value.trim();
  const description = document.getElementById("new-ach-desc").value.trim();
  
  if (!title || !issuer) {
    showToast("Achievement Title and Issuing Organization are required.", "error");
    return;
  }
  
  const id = `ach-${Date.now()}`;
  portfolioData.achievements.push({ id, title, issuer, date, description });
  
  // Reset
  document.getElementById("new-ach-title").value = "";
  document.getElementById("new-ach-issuer").value = "";
  document.getElementById("new-ach-date").value = "";
  document.getElementById("new-ach-desc").value = "";
  
  renderAdminAchievementsList();
  showToast(`Appended honor award: "${title}"`, "success");
}

function removeAchievement(index) {
  const title = portfolioData.achievements[index].title;
  portfolioData.achievements.splice(index, 1);
  renderAdminAchievementsList();
  showToast(`Removed honor award: "${title}"`, "success");
}

// Certifications list builder
function renderAdminCertificationsList() {
  const container = document.getElementById("admin-certifications-list");
  container.innerHTML = "";
  
  portfolioData.certifications.forEach((cert, idx) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <span style="font-weight:600; font-size:0.8rem;">${cert.name}</span>
      </div>
      <button class="admin-list-btn admin-list-btn-danger" onclick="removeCertification(${idx})"><i class="fa-solid fa-trash-can"></i></button>
    `;
    container.appendChild(row);
  });
}

function addNewCertification() {
  const name = document.getElementById("new-cert-name").value.trim();
  const issuer = document.getElementById("new-cert-issuer").value.trim();
  const date = document.getElementById("new-cert-date").value.trim();
  const credentialId = document.getElementById("new-cert-id").value.trim();
  const link = document.getElementById("new-cert-link").value.trim() || "https://coursera.org";
  
  if (!name || !issuer) {
    showToast("Certification Name and Issuing Agency are required.", "error");
    return;
  }
  
  const id = `cert-${Date.now()}`;
  portfolioData.certifications.push({ id, name, issuer, date, credentialId, link });
  
  // Reset
  document.getElementById("new-cert-name").value = "";
  document.getElementById("new-cert-issuer").value = "";
  document.getElementById("new-cert-date").value = "";
  document.getElementById("new-cert-id").value = "";
  document.getElementById("new-cert-link").value = "";
  
  renderAdminCertificationsList();
  showToast(`Appended certification: "${name}"`, "success");
}

function removeCertification(index) {
  const name = portfolioData.certifications[index].name;
  portfolioData.certifications.splice(index, 1);
  renderAdminCertificationsList();
  showToast(`Removed certification: "${name}"`, "success");
}

// ==========================================================================
// THEME CUSTOMIZER - INSTANT STYLE SWAPPING STYLES & ACCENTS
// ==========================================================================
function selectThemePreset(themeName, element) {
  document.querySelectorAll(".color-preset-circle").forEach(circle => circle.classList.remove("active"));
  if (element) element.classList.add("active");
  
  portfolioData.customization.theme = themeName;
  document.documentElement.setAttribute("data-theme", themeName);
  
  // Pick secondary fallback default colors to sync inputs
  let accent = "#06b6d4"; // teal
  if (themeName === "purple") accent = "#8b5cf6";
  else if (themeName === "crimson") accent = "#ef4444";
  else if (themeName === "emerald") accent = "#10b981";
  else if (themeName === "obsidian") accent = "#f4f4f5";
  
  document.getElementById("adm-accent-color").value = accent;
  portfolioData.customization.accentColor = accent;
  document.documentElement.style.setProperty("--primary", accent);
  
  showToast(`Preset theme changed to "${themeName}"`, "success");
  
  // Redraw SVG GPA Chart paths
  renderGPAChart();
}

function liveAccentChange(hexColor) {
  portfolioData.customization.accentColor = hexColor;
  document.documentElement.style.setProperty("--primary", hexColor);
  renderGPAChart();
}

function liveGlassChange(blurPx) {
  portfolioData.customization.glassmorphism = parseInt(blurPx);
  document.getElementById("glass-blur-lbl").innerText = `${blurPx}px`;
  document.documentElement.style.setProperty("--glass-blur", `${blurPx}px`);
}

function liveFontChange(fontName) {
  portfolioData.customization.font = fontName;
  document.documentElement.style.setProperty("--font-active", `var(--font-${fontName})`);
}

// ==========================================================================
// APPLY ALL FORM CHANGES & SYNC WITH LOCAL STORAGE DATABASE
// ==========================================================================
function saveAdminChanges() {
  if (!portfolioData) return;
  
  // 1. Save Profile bio Details
  portfolioData.profile.name = document.getElementById("adm-name").value.trim();
  portfolioData.profile.title = document.getElementById("adm-title").value.trim();
  portfolioData.profile.subtitle = document.getElementById("adm-subtitle").value.trim();
  portfolioData.profile.avatar = document.getElementById("adm-avatar").value.trim();
  portfolioData.profile.bioShort = document.getElementById("adm-bio-short").value.trim();
  portfolioData.profile.bio = document.getElementById("adm-bio-long").value.trim();
  portfolioData.profile.email = document.getElementById("adm-email").value.trim();
  portfolioData.profile.phone = document.getElementById("adm-phone").value.trim();
  portfolioData.profile.location = document.getElementById("adm-location").value.trim();
  portfolioData.profile.github = document.getElementById("adm-github").value.trim();
  portfolioData.profile.linkedin = document.getElementById("adm-linkedin").value.trim();
  
  // 2. Save Academic Details
  portfolioData.academics.institution = document.getElementById("adm-school").value.trim();
  portfolioData.academics.degree = document.getElementById("adm-degree").value.trim();
  portfolioData.academics.duration = document.getElementById("adm-school-years").value.trim();
  portfolioData.academics.overallCgpa = parseFloat(document.getElementById("adm-gpa").value).toFixed(2);
  
  // Course chips parsing
  const courseString = document.getElementById("adm-courses").value.trim();
  portfolioData.academics.courses = courseString ? courseString.split(",").map(c => c.trim()) : [];
  
  // GPA Semester fields extracting
  const gpaInputs = document.querySelectorAll(".sem-gpa-val");
  const cgpaInputs = document.querySelectorAll(".sem-cgpa-val");
  
  portfolioData.academics.semesters.forEach((sem, idx) => {
    if (gpaInputs[idx]) sem.gpa = parseFloat(gpaInputs[idx].value) || 4.0;
    if (cgpaInputs[idx]) sem.cgpa = parseFloat(cgpaInputs[idx].value) || 4.0;
  });
  
  // 3. Save customization details (already saved live, but let's sync state)
  portfolioData.customization.accentColor = document.getElementById("adm-accent-color").value;
  portfolioData.customization.glassmorphism = parseInt(document.getElementById("adm-glass-blur").value);
  portfolioData.customization.font = document.getElementById("adm-font-family").value;
  
  // Write to Storage and trigger re-renders
  saveStateToLocalStorage();
  
  renderProfileDetails();
  renderAcademicSection();
  renderSkillsSection();
  renderProjectsSection();
  renderAchievementsAndCerts();
  renderResumeSection();
  
  closeAdminDrawer();
  showToast("All settings saved and applied to live portfolio!", "success");
}

// ==========================================================================
// DATABASE PORTABILITY MECHANISMS (JSON BACKUP UTILITIES)
// ==========================================================================

function exportDataJSON() {
  const jsonString = JSON.stringify(portfolioData, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(jsonString);
  
  const exportFileDefaultName = 'portfolio-data.json';
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
  
  showToast("Database downloaded successfully as 'portfolio-data.json'.", "success");
}

function handleJSONImport(event) {
  const fileReader = new FileReader();
  const file = event.target.files[0];
  
  if (!file) return;
  
  fileReader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      
      // Simple schema validator checks
      if (!parsed.profile || !parsed.academics || !parsed.skills || !parsed.projects) {
        showToast("Invalid JSON file schema structure.", "error");
        return;
      }
      
      // Load
      portfolioData = parsed;
      saveStateToLocalStorage();
      
      // Complete view re-render
      renderProfileDetails();
      renderAcademicSection();
      renderSkillsSection();
      renderProjectsSection();
      renderAchievementsAndCerts();
      renderResumeSection();
      
      // Reset stylesheet variables dynamically
      const cust = portfolioData.customization;
      document.documentElement.setAttribute("data-theme", cust.theme);
      document.documentElement.style.setProperty("--primary", cust.accentColor);
      document.documentElement.style.setProperty("--glass-blur", `${cust.glassmorphism}px`);
      document.documentElement.style.setProperty("--font-active", `var(--font-${cust.font})`);
      
      // Update form fields
      populateAdminFields();
      
      showToast("Entire portfolio JSON configuration imported successfully!", "success");
    } catch (err) {
      showToast("Error parsing uploaded JSON file.", "error");
      console.error(err);
    }
  };
  
  fileReader.readAsText(file);
}

function resetPortfolioDefaults() {
  if (confirm("Are you absolutely sure you want to discard your custom settings and revert to original default student data?")) {
    portfolioData = { ...DEFAULT_PROFILE_DATA };
    saveStateToLocalStorage();
    
    // Complete view re-render
    renderProfileDetails();
    renderAcademicSection();
    renderSkillsSection();
    renderProjectsSection();
    renderAchievementsAndCerts();
    renderResumeSection();
    
    // Reset layout attributes
    const cust = portfolioData.customization;
    document.documentElement.setAttribute("data-theme", cust.theme);
    document.documentElement.style.setProperty("--primary", cust.accentColor);
    document.documentElement.style.setProperty("--glass-blur", `${cust.glassmorphism}px`);
    document.documentElement.style.setProperty("--font-active", `var(--font-${cust.font})`);
    
    // Sync forms
    populateAdminFields();
    
    showToast("Reverted all portfolio settings back to Stanford defaults.", "success");
  }
}

// ==========================================================================
// REGISTER SOFTWARE EVENT LISTENERS
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
  setupAdminTabs();
  
  // Open toggles
  document.getElementById("admin-toggle-btn").addEventListener("click", openAdminDrawer);
  document.getElementById("floating-admin-btn").addEventListener("click", openAdminDrawer);
  document.getElementById("admin-close-btn").addEventListener("click", closeAdminDrawer);
});
