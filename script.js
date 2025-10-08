let selectedProfiles = [];
const filtersDiv = document.getElementById('filters');
const resultsDiv = document.getElementById('results');

function normalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Récupère tous les noms de profils possibles
function getAllProfiles() {
  const profiles = new Set();
  listesArmees.forEach(liste => {
    liste.guerriers.forEach(p => profiles.add(p));
    liste.heros.forEach(p => profiles.add(p));
  });
  return Array.from(profiles);
}

const allProfiles = getAllProfiles();

function createFilterBox(profileName = null) {
  const container = document.createElement('div');
  container.classList.add('filter-box');

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Entrez un nom de héros ou guerrier';
  container.appendChild(input);

  const suggestions = document.createElement('div');
  suggestions.classList.add('suggestions');
  container.appendChild(suggestions);

  const removeBtn = document.createElement('span');
  removeBtn.textContent = '❌';
  removeBtn.title = 'Supprimer ce filtre';
  removeBtn.style.cursor = 'pointer';
  removeBtn.style.marginLeft = '10px';
  removeBtn.style.display = 'none'; // caché par défaut

  container.appendChild(removeBtn);

  if (profileName) {
    input.value = profileName;
    input.disabled = true;
    removeBtn.style.display = 'inline';
  }

  input.addEventListener('input', () => {
    const query = normalize(input.value);
    suggestions.innerHTML = '';
    if (query.length < 2) return;

    const matches = allProfiles.filter(name =>
      normalize(name).includes(query) && !selectedProfiles.includes(name)
    );

    matches.forEach(match => {
      const div = document.createElement('div');
      div.textContent = match;
      div.addEventListener('click', () => {
        input.value = match;
        input.disabled = true;
        removeBtn.style.display = 'inline';
        suggestions.innerHTML = '';
        selectedProfiles.push(match);

        updateResults();
        createFilterBox(); // Crée un nouveau champ vide
      });
      suggestions.appendChild(div);
    });
  });

  removeBtn.addEventListener('click', () => {
    const profileToRemove = input.value;
    selectedProfiles = selectedProfiles.filter(p => p !== profileToRemove);
    filtersDiv.removeChild(container);

    updateResults();

    // Vérifie s'il n'y a plus de champ vide => en créer un nouveau
    const hasEmptyInput = Array.from(filtersDiv.querySelectorAll('input')).some(i => !i.disabled);
    if (!hasEmptyInput) {
      createFilterBox();
    }
  });

  filtersDiv.appendChild(container);
}

function updateResults() {
  const results = listesArmees.filter(liste => {
    return selectedProfiles.every(profile =>
      liste.guerriers.includes(profile) || liste.heros.includes(profile)
    );
  });

  resultsDiv.innerHTML = '';

  if (results.length === 0) {
    resultsDiv.textContent = 'Aucune liste trouvée';
  } else {
    results.forEach(liste => {
      const div = document.createElement('div');
      div.innerHTML = `<strong>${liste.nom}</strong>`;
      resultsDiv.appendChild(div);
    });
  }
}

// Initialisation
createFilterBox();

