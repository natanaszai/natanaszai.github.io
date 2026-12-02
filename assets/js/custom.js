if (document.getElementById('contact-form')) {
  const form = document.getElementById('contact-form');
  const resultBox = document.getElementById('form-result');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = {
      vardas: document.getElementById('first-name').value,
      pavarde: document.getElementById('last-name').value,
      elPastas: document.getElementById('email').value,
      telefonas: document.getElementById('phone').value,
      adresas: document.getElementById('address').value,
      rating1: Number(document.getElementById('rating1').value),
      rating2: Number(document.getElementById('rating2').value),
      rating3: Number(document.getElementById('rating3').value),
    };

    const average = (formData.rating1 + formData.rating2 + formData.rating3) / 3;

    console.log(formData);

    resultBox.innerHTML = `
      <p>Vardas: ${formData.vardas}</p>
      <p>Pavardė: ${formData.pavarde}</p>
      <p>El. paštas: ${formData.elPastas}</p>
      <p>Tel. Numeris: ${formData.telefonas}</p>
      <p>Adresas: ${formData.adresas}</p>
      <p>Svetainės dizainas: ${formData.rating1}</p>
      <p>Informacijos aiškumas: ${formData.rating2}</p>
      <p>Bendras įspūdis: ${formData.rating3}</p>
      <p><strong>${formData.vardas} ${formData.pavarde}: ${average.toFixed(1)}</strong></p>
    `;
    resultBox.style.display = 'block';
  });

  document.getElementById('rating1').addEventListener('input', function () {
    document.getElementById('rating1-value').textContent = this.value;
  });
  document.getElementById('rating2').addEventListener('input', function () {
    document.getElementById('rating2-value').textContent = this.value;
  });
  document.getElementById('rating3').addEventListener('input', function () {
    document.getElementById('rating3-value').textContent = this.value;
  });

  const submitBtn = document.getElementById('submit-btn');
  const requiredFields = [
    document.getElementById('first-name'),
    document.getElementById('last-name'),
    document.getElementById('email'),
    document.getElementById('phone'),
    document.getElementById('address'),
  ];

  // =============REAL-TIME VALIDATION==============

  const nameRegex = /^[A-Za-zĄČĘĖĮŠŲŪŽąčęėįšųūž]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    'first-name': value => {
      if (value.trim() === '') return 'Privaloma užpildyti vardą';
      if (!nameRegex.test(value.trim())) return 'Vardą gali sudaryti tik raidės';
      return '';
    },
    'last-name': value => {
      if (value.trim() === '') return 'Privaloma užpildyti pavardę';
      if (!nameRegex.test(value.trim())) return 'Pavardę gali sudaryti tik raidės';
      return '';
    },
    'email': value => {
      if (value.trim() === '') return 'Privaloma įvesti el. paštą';
      if (!emailRegex.test(value.trim())) return 'Neteisingas el. pašto formatas';
      return '';
    },
    'address': value => {
      if (value.trim() === '') return 'Privaloma užpildyti adresą';
      return '';
    },
  };

  // true = laukas šiuo metu turi klaidą; visi "tušti" laukai laikomi klaidingais
  const fieldErrors = {
    'first-name': true,
    'last-name': true,
    'email': true,
    'address': true,
    'phone': true,
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const errorBox = document.getElementById(id + '-error');
    const message = validators[id](input.value);

    if (message) {
      input.classList.add('input-error');
      errorBox.textContent = message;
      fieldErrors[id] = true;
    } else {
      input.classList.remove('input-error');
      errorBox.textContent = '';
      fieldErrors[id] = false;
    }

    updateSubmitState();
  }

  function updateSubmitState() {
    const hasErrors = Object.values(fieldErrors).some(Boolean);
    submitBtn.disabled = hasErrors;
  }

  Object.keys(validators).forEach(id => {
    document.getElementById(id).addEventListener('input', () => validateField(id));
  });

  // ==================PHONE AUTO-FORMATTING==================

  const phoneInput = document.getElementById('phone');

  phoneInput.addEventListener('input', function () {
    let digits = this.value.replace(/\D/g, '');

    if (digits.startsWith('370')) {
      digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    let formatted = '';
    if (digits.length > 0) {
      formatted = '+370 ' + digits.slice(0, 3);
      if (digits.length > 3) {
        formatted += ' ' + digits.slice(3, 8);
      }
    }

    this.value = formatted;

    fieldErrors['phone'] = digits.length !== 8;
    updateSubmitState();
  });

  // ===============CLEAR BUTTON===============

  const clearBtn = document.getElementById('clear-btn');

  clearBtn.addEventListener('click', function () {
    document.getElementById('first-name').value = '';
    document.getElementById('last-name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('address').value = '';

    ['rating1', 'rating2', 'rating3'].forEach(id => {
      document.getElementById(id).value = 5;
      document.getElementById(id + '-value').textContent = 5;
    });

    ['first-name', 'last-name', 'email', 'address', 'phone'].forEach(id => {
      document.getElementById(id).classList.remove('input-error');
      const errorBox = document.getElementById(id + '-error');
      if (errorBox) errorBox.textContent = '';
    });

    fieldErrors['first-name'] = true;
    fieldErrors['last-name'] = true;
    fieldErrors['email'] = true;
    fieldErrors['address'] = true;
    fieldErrors['phone'] = true;
    updateSubmitState();

    resultBox.innerHTML = '';
    resultBox.style.display = 'none';
  });
}
// ===============SKILL KANBAN MODULE===============

const skills = [
  { id: 1, name: 'HTML & CSS',          status: 'atlikta',    xp: 60 },
  { id: 2, name: 'Git / GitHub',        status: 'atlikta',    xp: 40 },
  { id: 3, name: 'Responsive Design',   status: 'atlikta',    xp: 55 },
  { id: 4, name: 'JavaScript',          status: 'mokomasi',   xp: 70 },
  { id: 5, name: 'React',               status: 'mokomasi',   xp: 50 },
  { id: 6, name: 'Node.js',             status: 'planuojama', xp: 45 },
  { id: 7, name: 'TypeScript',          status: 'planuojama', xp: 35 },
  { id: 8, name: 'Testavimas (Jest)',   status: 'planuojama', xp: 30 },
];

const levels = [
  { level: 1, min: 0,   max: 49,      rank: 'Pradedantysis' },
  { level: 2, min: 50,  max: 149,     rank: 'Praktikantas' },
  { level: 3, min: 150, max: 299,     rank: 'Specialistas' },
  { level: 4, min: 300, max: Infinity, rank: 'Profesionalas' },
];

function updateUserIcon(level) {
  const icon = document.getElementById('user-level-icon');

  if (level === 1) {
    icon.src = 'assets/img/character-lvl4.svg';
  } else if (level === 2) {
    icon.src = 'assets/img/character-lvl3.svg';
  } else if (level === 3) {
    icon.src = 'assets/img/character-lvl2.svg';
  } else if (level === 4) {
    icon.src = 'assets/img/character-lvl1.svg';
  }
}

// Achievement update
function updateAchievements(doneCount, level) {
  const achievements = [
    { id: 'achievement-1', unlocked: doneCount >= 1 },
    { id: 'achievement-2', unlocked: doneCount >= 4 },
    { id: 'achievement-3', unlocked: level === 4 },
  ];

  achievements.forEach(a => {
    const card = document.getElementById(a.id);
    if (a.unlocked) {
      card.classList.add('unlocked');
      card.classList.remove('locked');
    } else {
      card.classList.add('locked');
      card.classList.remove('unlocked');
    }
  });
}

// Bendras XP ir lygio atnaujinimas
function updateProgress() {
  const totalXP = skills
    .filter(skill => skill.status === 'atlikta')
    .reduce((sum, skill) => sum + skill.xp, 0);

  const currentLevel = levels.find(lvl => totalXP >= lvl.min && totalXP <= lvl.max);

  updateUserIcon(currentLevel.level);   // ← новая строка, вставить именно здесь

  const totalSkills = skills.length;
  const doneSkills = skills.filter(skill => skill.status === 'atlikta').length;
  const donePercent = Math.round((doneSkills / totalSkills) * 100);

  document.getElementById('stat-total').textContent = totalSkills;
  document.getElementById('stat-done').textContent = doneSkills;
  document.getElementById('stat-percent').textContent = `${donePercent}%`;

  updateAchievements(doneSkills, currentLevel.level);

  document.getElementById('xp-total').textContent = `${totalXP} XP`;
  document.getElementById('xp-rank').textContent = `${currentLevel.level} lygis — ${currentLevel.rank}`;

  const bar = document.getElementById('xp-progress-bar');
  const nextLevelText = document.getElementById('xp-next-level');

  if (currentLevel.level === 4) {
    bar.style.width = '100%';
    nextLevelText.textContent = 'Pasiektas aukščiausias lygis!';
  } else {
    const nextLevel = levels.find(lvl => lvl.level === currentLevel.level + 1);
    const rangeSize = nextLevel.min - currentLevel.min;
    const progressInLevel = totalXP - currentLevel.min;
    const percent = (progressInLevel / rangeSize) * 100;

    bar.style.width = `${percent}%`;
    nextLevelText.textContent = `${progressInLevel} / ${rangeSize} XP iki ${nextLevel.level} lygio (${nextLevel.rank})`;
  }

  return { totalXP, currentLevel };
}

// skill atvaizdavimas pagal statusą
function renderSkillCards() {
  const columns = {
    planuojama: document.getElementById('column-planuojama'),
    mokomasi: document.getElementById('column-mokomasi'),
    atlikta: document.getElementById('column-atlikta'),
  };

  Object.values(columns).forEach(col => col.innerHTML = '');

  skills.forEach(skill => {
    const cardHTML = `
      <div class="skill-card" data-id="${skill.id}">
        <div class="skill-card-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-xp">${skill.xp} XP</span>
        </div>
        <select class="skill-status-select mt-2" onchange="updateSkillStatus(${skill.id}, this.value)">
          <option value="planuojama" ${skill.status === 'planuojama' ? 'selected' : ''}>Planuojama</option>
          <option value="mokomasi" ${skill.status === 'mokomasi' ? 'selected' : ''}>Mokomasi</option>
          <option value="atlikta" ${skill.status === 'atlikta' ? 'selected' : ''}>Atlikta</option>
        </select>
      </div>
    `;
    columns[skill.status].insertAdjacentHTML('beforeend', cardHTML);
  });
}

// Konkretus skill
function updateSkillStatus(id, newStatus) {
  const skill = skills.find(s => s.id === id);
  skill.status = newStatus;

  saveSkillsToStorage();
  renderSkillCards();
  updateProgress();
}

// ============localStorage============

const STORAGE_KEY = 'skillKanbanData';

// save skills to localStorage
function saveSkillsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
}

// load skills from localStorage
function loadSkillsFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    const savedSkills = JSON.parse(saved);
    savedSkills.forEach(savedSkill => {
      const skill = skills.find(s => s.id === savedSkill.id);
      if (skill) {
        skill.status = savedSkill.status;
      }
    });
  }
}

loadSkillsFromStorage();
renderSkillCards();
updateProgress();