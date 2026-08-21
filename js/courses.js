/**
 * BeniForm - Courses Data & Renderer
 */

const COURSES_DATA = [
  {
    id: "inf-101",
    title: "Informatique & Bureautique",
    category: "informatique",
    badge: "Populaire",
    description: "Maîtrisez Word, Excel, PowerPoint et la navigation Internet pour être autonome dans la gestion des documents et le travail de bureau.",
    duration: "4 Semaines",
    schedule: "Matin / Après-midi",
    price: 25, // USD
    icon: "fa-laptop-code",
    prerequisites: "Débutant accepté",
    details: "Ce module pratique prépare les élèves aux exigences modernes des études et du monde professionnel. 80% de manipulations sur ordinateur."
  },
  {
    id: "cod-201",
    title: "Initiation au Codage & Web",
    category: "informatique",
    badge: "Nouveau",
    description: "Apprenez à créer vos propres sites web et jeux avec HTML, CSS et JavaScript. Développement de la logique algorithmique.",
    duration: "6 Semaines",
    schedule: "Matin / Soir",
    price: 35,
    icon: "fa-code",
    prerequisites: "Notions de base en informatique",
    details: "Idéal pour développer la créativité numérique des jeunes. Chaque participant créera un projet web complet."
  },
  {
    id: "ang-101",
    title: "Anglais Intensif (Spoken English)",
    category: "langues",
    badge: "Recommandé",
    description: "Développez votre fluidité à l'oral, la grammaire et la compréhension grâce à une méthode d'immersion interactive.",
    duration: "5 Semaines",
    schedule: "Matin / Après-midi",
    price: 30,
    icon: "fa-language",
    prerequisites: "Tous niveaux (Tests de niveau)",
    details: "Jeux de rôles, débats, écoute audio et exercices pratiques de conversation pour vaincre la timidité."
  },
  {
    id: "soutien-math",
    title: "Soutien Scolaire : Math-Physique",
    category: "soutien",
    badge: "Renforcement",
    description: "Remise à niveau intensive en Mathématiques et Physique pour aborder la rentrée scolaire prochaine en toute confiance.",
    duration: "4 Semaines",
    schedule: "Matin",
    price: 20,
    icon: "fa-calculator",
    prerequisites: "Élèves de la 7e EB à la 4e Humanités",
    details: "Explications simplifiées, résolutions d'examens d'État et d'exercices types avec méthodes personnalisées."
  },
  {
    id: "des-101",
    title: "Design Graphique & Retouche Photo",
    category: "creatif",
    badge: "Créatif",
    description: "Créez des affiches, logos, cartes de visite et visuels réseaux sociaux avec Photoshop, Canva et Illustrator.",
    duration: "4 Semaines",
    schedule: "Après-midi",
    price: 30,
    icon: "fa-palette",
    prerequisites: "Initiation informatique",
    details: "Apprentissage de la théorie des couleurs, typographie et création visuelle professionnelle pour débutants."
  },
  {
    id: "soutien-fr",
    title: "Techniques d'Expression & Français",
    category: "langues",
    badge: "Utile",
    description: "Améliorez votre orthographe, votre rédaction de dissertations/compte-rendu et prenez la parole en public avec aisance.",
    duration: "4 Semaines",
    schedule: "Après-midi",
    price: 20,
    icon: "fa-feather",
    prerequisites: "Élèves Primaire & Secondaire",
    details: "Techniques d'art oratoire, dictées dirigées et ateliers d'écriture créative."
  }
];

// Base Registration Fee
const BASE_REGISTRATION_FEE = 10;

/**
 * Render course cards in the courses section
 */
function renderCourseCards(filterCategory = 'all') {
  const container = document.getElementById('courses-grid');
  if (!container) return;

  const filtered = filterCategory === 'all' 
    ? COURSES_DATA 
    : COURSES_DATA.filter(c => c.category === filterCategory);

  container.innerHTML = filtered.map(course => `
    <div class="course-card">
      <div>
        <span class="course-badge">${course.badge}</span>
        <h3><i class="fa-solid ${course.icon}"></i> ${course.title}</h3>
        <p>${course.description}</p>
        
        <div class="course-meta">
          <span><i class="fa-regular fa-clock"></i> ${course.duration}</span>
          <span><i class="fa-solid fa-calendar-week"></i> ${course.schedule}</span>
        </div>

        <div class="course-price">
          ${course.price} $ <small style="font-size:0.8rem; font-weight:normal; color:var(--text-muted);">/ session</small>
        </div>
      </div>

      <div class="course-actions">
        <button class="btn btn-secondary btn-sm" onclick="showCourseDetails('${course.id}')" style="flex:1;">
          <i class="fa-solid fa-eye"></i> Détails
        </button>
        <a href="#inscription" onclick="selectCourseInForm('${course.id}')" class="btn btn-primary btn-sm" style="flex:1;">
          <i class="fa-solid fa-plus"></i> Choisir
        </a>
      </div>
    </div>
  `).join('');
}

/**
 * Render course selection checkboxes in the registration form
 */
function renderCourseCheckboxes() {
  const container = document.getElementById('courses-checkbox-grid');
  if (!container) return;

  container.innerHTML = COURSES_DATA.map(course => `
    <label class="course-checkbox-card" id="card-chk-${course.id}">
      <input type="checkbox" name="selectedCourses" value="${course.id}" data-price="${course.price}" onchange="updateFormPriceSummary()">
      <div class="course-checkbox-info">
        <h4>${course.title}</h4>
        <p>+ ${course.price} $</p>
      </div>
    </label>
  `).join('');
}
