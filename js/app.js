/**
 * BeniForm - Main Application Logic & Event Listeners
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render initial course catalog & checkboxes
  renderCourseCards('all');
  renderCourseCheckboxes();
  initFormNavigation();
  updateFormPriceSummary();

  // 2. Set up category filter tabs
  initCategoryTabs();

  // 3. Set up Modals and Drawer listeners
  initModalsAndDrawers();

  // 4. Initialize Admin Submissions Dashboard
  updateAdminBadgeCount();
  renderAdminTable();

  // 5. Mobile Navigation Menu Toggle
  initMobileNav();
});

/**
 * Category Tabs Handling
 */
function initCategoryTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-category');
      renderCourseCards(cat);
    });
  });
}

/**
 * Show Course Details Modal
 */
function showCourseDetails(courseId) {
  const course = COURSES_DATA.find(c => c.id === courseId);
  if (!course) return;

  const modalContent = document.getElementById('course-modal-content');
  if (!modalContent) return;

  modalContent.innerHTML = `
    <span class="course-badge">${course.badge}</span>
    <h2 style="font-family:var(--font-heading); font-size:1.8rem; margin:10px 0;"><i class="fa-solid ${course.icon}" style="color:var(--primary);"></i> ${course.title}</h2>
    
    <p style="color:var(--text-muted); font-size:1rem; margin-bottom:20px;">${course.details || course.description}</p>

    <div style="background:var(--bg-input); border:1px solid var(--border-color); border-radius:8px; padding:16px; margin-bottom:20px;">
      <p style="margin-bottom:8px;"><strong><i class="fa-regular fa-clock" style="color:var(--primary);"></i> Durée :</strong> ${course.duration}</p>
      <p style="margin-bottom:8px;"><strong><i class="fa-solid fa-calendar-days" style="color:var(--primary);"></i> Horaire :</strong> ${course.schedule}</p>
      <p style="margin-bottom:8px;"><strong><i class="fa-solid fa-graduation-cap" style="color:var(--primary);"></i> Prérequis :</strong> ${course.prerequisites}</p>
      <p style="font-size:1.2rem; color:var(--primary); font-weight:800; margin-top:10px;">Frais : ${course.price} $</p>
    </div>

    <div style="display:flex; justify-content:flex-end; gap:12px;">
      <button class="btn btn-secondary btn-sm" onclick="closeModal('course-modal')">Fermer</button>
      <a href="#inscription" onclick="closeModal('course-modal'); selectCourseInForm('${course.id}');" class="btn btn-primary btn-sm">
        <i class="fa-solid fa-plus"></i> S'inscrire à ce cours
      </a>
    </div>
  `;

  openModal('course-modal');
}

/**
 * Modal & Drawer Event Handlers
 */
function initModalsAndDrawers() {
  // Receipt Modal Close
  const closeReceiptModalBtn = document.getElementById('close-receipt-modal');
  const closeReceiptBtn = document.getElementById('close-receipt-btn');
  if (closeReceiptModalBtn) closeReceiptModalBtn.onclick = () => closeModal('receipt-modal');
  if (closeReceiptBtn) closeReceiptBtn.onclick = () => closeModal('receipt-modal');

  // Course Modal Close
  const closeCourseModalBtn = document.getElementById('close-course-modal');
  if (closeCourseModalBtn) closeCourseModalBtn.onclick = () => closeModal('course-modal');

  // Admin Drawer Toggle
  const openAdminBtn = document.getElementById('open-admin-btn');
  const closeAdminBtn = document.getElementById('close-admin-drawer');
  if (openAdminBtn) openAdminBtn.onclick = () => openModal('admin-drawer');
  if (closeAdminBtn) closeAdminBtn.onclick = () => closeModal('admin-drawer');

  // Search input in Admin Drawer
  const adminSearch = document.getElementById('admin-search-input');
  if (adminSearch) {
    adminSearch.addEventListener('input', (e) => {
      renderAdminTable(e.target.value);
    });
  }

  // Export CSV button
  const exportBtn = document.getElementById('export-csv-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportSubmissionsCSV);
  }
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

/**
 * Mobile Navbar Toggle
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

/**
 * Admin Table Dashboard Functions
 */
function updateAdminBadgeCount() {
  const countBadge = document.getElementById('badge-count');
  const list = getStoredSubmissions();
  if (countBadge) countBadge.textContent = list.length;
}

function renderAdminTable(filterText = '') {
  const tbody = document.getElementById('admin-submissions-list');
  const emptyMsg = document.getElementById('no-submissions-msg');
  if (!tbody) return;

  let list = getStoredSubmissions();

  if (filterText.trim() !== '') {
    const q = filterText.toLowerCase();
    list = list.filter(item => 
      item.nomComplet.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.telTuteur.toLowerCase().includes(q) ||
      item.coursList.toLowerCase().includes(q)
    );
  }

  if (list.length === 0) {
    tbody.innerHTML = '';
    if (emptyMsg) emptyMsg.style.display = 'block';
    return;
  }

  if (emptyMsg) emptyMsg.style.display = 'none';

  tbody.innerHTML = list.map((item, idx) => `
    <tr>
      <td><strong style="color:var(--primary);">${item.id}</strong><br><small style="color:var(--text-muted);">${item.date}</small></td>
      <td><strong>${item.nomComplet}</strong><br><small style="color:var(--text-muted);">${item.sexe} - ${item.dateNaissance}</small></td>
      <td>${item.niveau}</td>
      <td><small style="display:block; max-width:200px;">${item.coursList}</small></td>
      <td>${item.nomTuteur}<br><small style="color:var(--text-muted);">${item.telTuteur}</small></td>
      <td>
        <button class="btn btn-outline-sm" onclick="reprintReceipt('${item.id}')" title="Revoir la fiche"><i class="fa-solid fa-print"></i></button>
        <button class="btn btn-outline-sm" onclick="deleteSubmission('${item.id}')" style="color:var(--danger); border-color:var(--danger);" title="Supprimer"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function reprintReceipt(id) {
  const list = getStoredSubmissions();
  const found = list.find(item => item.id === id);
  if (found) {
    populateReceiptModal(found);
    closeModal('admin-drawer');
  }
}

function deleteSubmission(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette inscription ?")) return;

  let list = getStoredSubmissions();
  list = list.filter(item => item.id !== id);
  localStorage.setItem('beniFormSubmissions', JSON.stringify(list));
  updateAdminBadgeCount();
  renderAdminTable();
  showToast("Inscription supprimée.", "error");
}

/**
 * Export Registrations to CSV file
 */
function exportSubmissionsCSV() {
  const list = getStoredSubmissions();
  if (list.length === 0) {
    alert("Aucune inscription à exporter.");
    return;
  }

  const headers = ["Fiche ID", "Date", "Eleve Nom", "Sexe", "Date Naissance", "Niveau", "Tel Eleve", "Cours", "Horaire", "Mode", "Tuteur", "Tel Tuteur", "Adresse", "Frais"];
  const rows = list.map(item => [
    `"${item.id}"`,
    `"${item.date}"`,
    `"${item.nomComplet}"`,
    `"${item.sexe}"`,
    `"${item.dateNaissance}"`,
    `"${item.niveau}"`,
    `"${item.telEleve}"`,
    `"${item.coursList.replace(/"/g, '""')}"`,
    `"${item.horaire}"`,
    `"${item.modeCours}"`,
    `"${item.nomTuteur}"`,
    `"${item.telTuteur}"`,
    `"${item.adresse.replace(/"/g, '""')}"`,
    `"${item.totalFee}"`
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `inscriptions_beniform_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Toast Helper Notification
 */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}
