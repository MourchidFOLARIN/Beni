/**
 * BeniForm - Form Navigation, Validation, Fee Calculation & Submission Manager
 */

let currentStep = 1;

/**
 * Initialize Multi-Step Navigation Events
 */
function initFormNavigation() {
  const nextBtns = document.querySelectorAll('.next-step-btn');
  const prevBtns = document.querySelectorAll('.prev-step-btn');
  const form = document.getElementById('student-registration-form');

  nextBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetStep = parseInt(btn.getAttribute('data-next'));
      if (validateStep(currentStep)) {
        goToStep(targetStep);
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetStep = parseInt(btn.getAttribute('data-prev'));
      goToStep(targetStep);
    });
  });

  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

/**
 * Switch Active Step View
 */
function goToStep(stepNumber) {
  // Update step visibility
  document.querySelectorAll('.form-step').forEach(step => {
    step.classList.remove('active');
  });

  const activeStepEl = document.getElementById(`step-${stepNumber}`);
  if (activeStepEl) {
    activeStepEl.classList.add('active');
  }

  currentStep = stepNumber;

  // Update Progress Indicator
  const totalSteps = 4;
  const progressPercent = ((stepNumber - 1) / (totalSteps - 1)) * 100;
  const progressFill = document.getElementById('progress-bar-fill');
  if (progressFill) {
    progressFill.style.width = `${progressPercent}%`;
  }

  document.querySelectorAll('.step-item').forEach(item => {
    const itemStep = parseInt(item.getAttribute('data-step'));
    item.classList.remove('active', 'completed');

    if (itemStep === stepNumber) {
      item.classList.add('active');
    } else if (itemStep < stepNumber) {
      item.classList.add('completed');
    }
  });

  // If entering step 4, generate summary
  if (stepNumber === 4) {
    renderFormSummary();
  }
}

/**
 * Field Validation Per Step
 */
function validateStep(step) {
  let isValid = true;

  if (step === 1) {
    const nom = document.getElementById('nom');
    const postnom = document.getElementById('postnom');
    const sexe = document.getElementById('sexe');
    const dateNaissance = document.getElementById('date-naissance');
    const niveau = document.getElementById('niveau');

    isValid = validateField(nom, 'err-nom') && isValid;
    isValid = validateField(postnom, 'err-postnom') && isValid;
    isValid = validateField(sexe, 'err-sexe') && isValid;
    isValid = validateField(dateNaissance, 'err-date-naissance') && isValid;
    isValid = validateField(niveau, 'err-niveau') && isValid;
  }

  if (step === 2) {
    const checkedCourses = document.querySelectorAll('input[name="selectedCourses"]:checked');
    const errCourses = document.getElementById('err-courses');
    const horaire = document.getElementById('horaire');

    if (checkedCourses.length === 0) {
      if (errCourses) errCourses.style.display = 'block';
      isValid = false;
    } else {
      if (errCourses) errCourses.style.display = 'none';
    }

    isValid = validateField(horaire, 'err-horaire') && isValid;
  }

  if (step === 3) {
    const nomTuteur = document.getElementById('nom-tuteur');
    const telephoneTuteur = document.getElementById('telephone-tuteur');
    const adresse = document.getElementById('adresse');

    isValid = validateField(nomTuteur, 'err-nom-tuteur') && isValid;
    isValid = validateField(telephoneTuteur, 'err-telephone-tuteur') && isValid;
    isValid = validateField(adresse, 'err-adresse') && isValid;
  }

  return isValid;
}

function validateField(inputEl, errorId) {
  if (!inputEl) return true;
  const parentGroup = inputEl.closest('.form-group');
  const errorEl = document.getElementById(errorId);

  if (!inputEl.value || inputEl.value.trim() === '') {
    if (parentGroup) parentGroup.classList.add('has-error');
    if (errorEl) errorEl.style.display = 'block';
    return false;
  } else {
    if (parentGroup) parentGroup.classList.remove('has-error');
    if (errorEl) errorEl.style.display = 'none';
    return true;
  }
}

/**
 * Update Total Pricing Estimator
 */
function updateFormPriceSummary() {
  const checkboxes = document.querySelectorAll('input[name="selectedCourses"]');
  let coursesTotal = 0;
  let count = 0;

  checkboxes.forEach(chk => {
    const card = chk.closest('.course-checkbox-card');
    if (chk.checked) {
      coursesTotal += parseFloat(chk.getAttribute('data-price') || 0);
      count++;
      if (card) card.classList.add('selected');
    } else {
      if (card) card.classList.remove('selected');
    }
  });

  const totalFee = BASE_REGISTRATION_FEE + coursesTotal;

  const countEl = document.getElementById('selected-courses-count');
  const coursesFeeEl = document.getElementById('courses-fee-display');
  const totalAmountEl = document.getElementById('total-amount-display');

  if (countEl) countEl.textContent = count;
  if (coursesFeeEl) coursesFeeEl.textContent = `${coursesTotal} $`;
  if (totalAmountEl) totalAmountEl.textContent = `${totalFee} $`;

  return totalFee;
}

/**
 * Select a specific course programmatically when clicking "Choisir" on course cards
 */
function selectCourseInForm(courseId) {
  const chk = document.querySelector(`input[name="selectedCourses"][value="${courseId}"]`);
  if (chk) {
    chk.checked = true;
    updateFormPriceSummary();
  }
}

/**
 * Render Step 4 Summary Card
 */
function renderFormSummary() {
  const summaryBox = document.getElementById('summary-card-content');
  if (!summaryBox) return;

  const nom = document.getElementById('nom')?.value || '';
  const postnom = document.getElementById('postnom')?.value || '';
  const sexe = document.getElementById('sexe')?.value || '';
  const dateNaissance = document.getElementById('date-naissance')?.value || '';
  const niveau = document.getElementById('niveau')?.value || '';
  const telEleve = document.getElementById('telephone-eleve')?.value || 'Non spécifié';

  const horaire = document.getElementById('horaire')?.value || '';
  const modeCours = document.getElementById('mode-cours')?.value || '';

  const nomTuteur = document.getElementById('nom-tuteur')?.value || '';
  const telTuteur = document.getElementById('telephone-tuteur')?.value || '';
  const adresse = document.getElementById('adresse')?.value || '';

  const checkedCourses = document.querySelectorAll('input[name="selectedCourses"]:checked');
  const selectedCourseTitles = Array.from(checkedCourses).map(c => {
    const courseObj = COURSES_DATA.find(cd => cd.id === c.value);
    return courseObj ? courseObj.title : c.value;
  });

  const total = updateFormPriceSummary();

  summaryBox.innerHTML = `
    <div class="summary-group">
      <h4><i class="fa-solid fa-user-graduate"></i> Apprenant</h4>
      <p><strong>Nom & Prénom :</strong> ${nom.toUpperCase()} ${postnom}</p>
      <p><strong>Sexe / Naissance :</strong> ${sexe} (${dateNaissance}) | <strong>Niveau :</strong> ${niveau}</p>
      <p><strong>Téléphone Élève :</strong> ${telEleve}</p>
    </div>

    <div class="summary-group">
      <h4><i class="fa-solid fa-book-open"></i> Formations choisies</h4>
      <p><strong>Cours :</strong> ${selectedCourseTitles.join(', ')}</p>
      <p><strong>Tranche horaire :</strong> ${horaire} (${modeCours})</p>
    </div>

    <div class="summary-group">
      <h4><i class="fa-solid fa-people-roof"></i> Tuteur & Contact</h4>
      <p><strong>Parent/Tuteur :</strong> ${nomTuteur} (${telTuteur})</p>
      <p><strong>Adresse :</strong> ${adresse}</p>
    </div>

    <div class="summary-group" style="border-bottom:none;">
      <h4><i class="fa-solid fa-receipt"></i> Estimation des Frais</h4>
      <p style="font-size:1.1rem; color:var(--primary); font-weight:700;">Total à régler : ${total} $ (dont ${BASE_REGISTRATION_FEE} $ de frais d'inscription)</p>
    </div>
  `;
}

/**
 * Handle Form Submission
 */
function handleFormSubmit(e) {
  e.preventDefault();

  const acceptTerms = document.getElementById('accept-terms');
  const errTerms = document.getElementById('err-terms');

  if (!acceptTerms || !acceptTerms.checked) {
    if (errTerms) errTerms.style.display = 'block';
    return;
  } else {
    if (errTerms) errTerms.style.display = 'none';
  }

  // Generate Submission Record
  const now = new Date();
  const dateStr = now.toLocaleDateString('fr-FR');
  const registrationId = `BF-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const nom = document.getElementById('nom').value.trim();
  const postnom = document.getElementById('postnom').value.trim();
  const sexe = document.getElementById('sexe').value;
  const dateNaissance = document.getElementById('date-naissance').value;
  const niveau = document.getElementById('niveau').value;
  const telEleve = document.getElementById('telephone-eleve').value || '---';

  const horaire = document.getElementById('horaire').value;
  const modeCours = document.getElementById('mode-cours').value;

  const nomTuteur = document.getElementById('nom-tuteur').value.trim();
  const telTuteur = document.getElementById('telephone-tuteur').value.trim();
  const emailTuteur = document.getElementById('email-tuteur').value || '---';
  const adresse = document.getElementById('adresse').value.trim();
  const remarques = document.getElementById('remarques').value || 'Aucune';

  const checkedCourses = document.querySelectorAll('input[name="selectedCourses"]:checked');
  const selectedCourseObjs = Array.from(checkedCourses).map(c => {
    return COURSES_DATA.find(cd => cd.id === c.value) || { title: c.value, price: parseFloat(c.getAttribute('data-price') || 0) };
  });

  const totalFee = updateFormPriceSummary();

  const submissionObj = {
    id: registrationId,
    date: dateStr,
    nom,
    postnom,
    nomComplet: `${nom.toUpperCase()} ${postnom}`,
    sexe,
    dateNaissance,
    niveau,
    telEleve,
    horaire,
    modeCours,
    nomTuteur,
    telTuteur,
    emailTuteur,
    adresse,
    remarques,
    coursList: selectedCourseObjs.map(c => c.title).join(', '),
    totalFee: `${totalFee} $`
  };

  // Save to LocalStorage
  saveSubmissionToLocalStorage(submissionObj);

  // Populate Printable Receipt Modal
  populateReceiptModal(submissionObj);

  // Reset Form
  e.target.reset();
  goToStep(1);
  updateFormPriceSummary();

  // Show Success Toast
  showToast("Inscription enregistrée avec succès !", "success");
}

/**
 * LocalStorage Storage Helper
 */
function getStoredSubmissions() {
  try {
    const data = localStorage.getItem('beniFormSubmissions');
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

function saveSubmissionToLocalStorage(obj) {
  const current = getStoredSubmissions();
  current.unshift(obj);
  localStorage.setItem('beniFormSubmissions', JSON.stringify(current));
  updateAdminBadgeCount();
  renderAdminTable();
}

/**
 * Populate Receipt Modal Fields
 */
function populateReceiptModal(obj) {
  document.getElementById('receipt-id').textContent = obj.id;
  document.getElementById('receipt-date').textContent = obj.date;
  document.getElementById('r-nom-complet').textContent = obj.nomComplet;
  document.getElementById('r-sexe').textContent = obj.sexe;
  document.getElementById('r-date-naissance').textContent = obj.dateNaissance;
  document.getElementById('r-niveau').textContent = obj.niveau;
  document.getElementById('r-tel-eleve').textContent = obj.telEleve;

  document.getElementById('r-cours-list').textContent = obj.coursList;
  document.getElementById('r-horaire').textContent = obj.horaire;
  document.getElementById('r-mode').textContent = obj.modeCours;

  document.getElementById('r-tuteur-nom').textContent = obj.nomTuteur;
  document.getElementById('r-tuteur-tel').textContent = obj.telTuteur;
  document.getElementById('r-adresse').textContent = obj.adresse;

  document.getElementById('r-total-fee').textContent = obj.totalFee;

  // Open Modal
  const modal = document.getElementById('receipt-modal');
  if (modal) modal.classList.add('active');
}
