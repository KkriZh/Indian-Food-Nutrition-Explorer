const fallbackFoods = [
  {
    id: "roti",
    name: "Roti",
    region: "Pan-Indian",
    serving: "1 medium roti (40 g)",
    protein: 3.1,
    carbs: 18.2,
    fat: 0.7,
    fiber: 2.7,
    calories: 97,
    description: "A whole-wheat flatbread that pairs with dals, sabzi, and curries across Indian homes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20piece%20of%20Chapati.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_piece_of_Chapati.jpg"
  },
  {
    id: "aloo-sabzi",
    name: "Aloo Sabzi",
    region: "North India",
    serving: "1 bowl (150 g)",
    protein: 3.4,
    carbs: 22.6,
    fat: 6.2,
    fiber: 4.5,
    calories: 162,
    description: "A spiced potato curry cooked with tomatoes and masala, often served with roti or poori.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aloo%20sabzi%20at%20Mughalsarai%20Junction.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aloo_sabzi_at_Mughalsarai_Junction.jpg"
  },
  {
    id: "idli",
    name: "Idli",
    region: "South India",
    serving: "2 idlis (100 g)",
    protein: 3.5,
    carbs: 28.0,
    fat: 0.4,
    fiber: 2.0,
    calories: 120,
    description: "Steamed fermented rice cakes that are light, easy to digest, and usually served with sambar and chutney.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Idli%20-%20A%20Traditional%20Indian%20Food.JPG?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Idli_-_A_Traditional_Indian_Food.JPG"
  },
  {
    id: "samosa",
    name: "Samosa",
    region: "North India",
    serving: "1 samosa (100 g)",
    protein: 5.2,
    carbs: 32.1,
    fat: 17.4,
    fiber: 3.1,
    calories: 262,
    description: "A deep-fried pastry filled with spiced potato or peas, popular as a snack and street food.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samosa%20with%20tomato%20chutney.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Samosa_with_tomato_chutney.jpg"
  },
  {
    id: "chowmein",
    name: "Chowmein",
    region: "Indo-Chinese",
    serving: "1 plate (180 g)",
    protein: 7.6,
    carbs: 36.4,
    fat: 11.2,
    fiber: 3.3,
    calories: 278,
    description: "A street-style stir-fried noodle dish made popular in Indo-Chinese cuisine with vegetables and sauces.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chow%20mein%20%2820241011%29.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chow_mein_(20241011).jpg"
  },
  {
    id: "dosa",
    name: "Dosa",
    region: "South India",
    serving: "1 plain dosa (100 g)",
    protein: 4.4,
    carbs: 30.8,
    fat: 5.2,
    fiber: 2.2,
    calories: 168,
    description: "A thin fermented rice-lentil crepe that is crisp on the edges and often served with chutney and sambar.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20dosa%20masala.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_dosa_masala.jpg"
  },
  {
    id: "rajma-chawal",
    name: "Rajma Chawal",
    region: "North India",
    serving: "1 plate (250 g)",
    protein: 9.8,
    carbs: 45.3,
    fat: 6.1,
    fiber: 8.4,
    calories: 312,
    description: "A comforting meal of red kidney bean curry served over steamed rice, common in Punjabi and North Indian homes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rajma%20Chawal.JPG?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rajma_Chawal.JPG"
  },
  {
    id: "chole-bhature",
    name: "Chole Bhature",
    region: "Punjab",
    serving: "1 plate (220 g)",
    protein: 11.3,
    carbs: 52.7,
    fat: 18.9,
    fiber: 9.1,
    calories: 418,
    description: "Spiced chickpea curry served with deep-fried fermented bread, a classic indulgent North Indian combo.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chole%20Bhature.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chole_Bhature.jpg"
  },
  {
    id: "poha",
    name: "Poha",
    region: "Madhya Pradesh & Maharashtra",
    serving: "1 bowl (150 g)",
    protein: 4.2,
    carbs: 32.8,
    fat: 7.1,
    fiber: 2.9,
    calories: 214,
    description: "Flattened rice cooked with mustard seeds, onions, turmeric, and peanuts, popular as a breakfast dish.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Poha.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Poha.jpg"
  },
  {
    id: "ragi-mudde",
    name: "Ragi Mudde",
    region: "Karnataka",
    serving: "1 ball (180 g)",
    protein: 5.8,
    carbs: 35.6,
    fat: 1.2,
    fiber: 6.4,
    calories: 189,
    description: "Soft finger-millet balls usually served with saaru or soppu, valued for satiety and higher fiber content.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RAGI%20MUDDE.JPG?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:RAGI_MUDDE.JPG"
  },
  {
    id: "litti-chokha",
    name: "Litti Chokha",
    region: "Bihar",
    serving: "2 litti + chokha (220 g)",
    protein: 10.4,
    carbs: 47.1,
    fat: 11.8,
    fiber: 8.7,
    calories: 356,
    description: "Roasted wheat balls stuffed with sattu and served with smoky mashed vegetables, a signature Bihari dish.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Litti%20Chokha.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Litti_Chokha.jpg"
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka",
    region: "Pan-Indian",
    serving: "1 bowl (180 g)",
    protein: 9.1,
    carbs: 20.2,
    fat: 8.4,
    fiber: 6.6,
    calories: 212,
    description: "Cooked lentils finished with a hot tempering of ghee, cumin, garlic, and spices for rich flavor.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dal%20tadka.JPG?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dal_tadka.JPG"
  }
];

const state = {
  foods: [],
  filteredFoods: []
};

const elements = {
  searchForm: document.querySelector("#searchForm"),
  searchInput: document.querySelector("#searchInput"),
  clearSearch: document.querySelector("#clearSearch"),
  results: document.querySelector("#results"),
  resultsTitle: document.querySelector("#resultsTitle"),
  noResults: document.querySelector("#noResults"),
  foodModal: document.querySelector("#foodModal"),
  closeModal: document.querySelector("#closeModal"),
  modalFoodImage: document.querySelector("#modalFoodImage"),
  modalFoodRegion: document.querySelector("#modalFoodRegion"),
  modalFoodName: document.querySelector("#modalFoodName"),
  modalFoodDescription: document.querySelector("#modalFoodDescription"),
  modalFoodServing: document.querySelector("#modalFoodServing"),
  modalFoodCalories: document.querySelector("#modalFoodCalories"),
  modalNutritionGrid: document.querySelector("#modalNutritionGrid"),
  modalFoodSource: document.querySelector("#modalFoodSource")
};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  bindEvents();
  state.foods = await loadFoods();
  state.filteredFoods = [...state.foods];
  renderFoods(state.filteredFoods);
}

function bindEvents() {
  elements.searchForm.addEventListener("submit", handleSearch);
  elements.searchInput.addEventListener("input", handleSearch);
  elements.clearSearch.addEventListener("click", clearSearch);
  elements.results.addEventListener("click", handleResultsClick);
  elements.closeModal.addEventListener("click", closeModal);
  elements.foodModal.addEventListener("click", handleModalClick);
  document.addEventListener("keydown", handleKeydown);
}

async function loadFoods() {
  try {
    const response = await fetch("./foods.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`foods.json returned ${response.status}`);
    }

    const foods = await response.json();
    return Array.isArray(foods) && foods.length > 0 ? foods : fallbackFoods;
  } catch (error) {
    console.warn("Using bundled fallback data because foods.json could not be loaded.", error);
    return fallbackFoods;
  }
}

function handleSearch(event) {
  if (event.type === "submit") {
    event.preventDefault();
  }

  const query = elements.searchInput.value.trim().toLowerCase();
  state.filteredFoods = state.foods.filter((food) => {
    const searchableText = [food.name, food.region, food.description].join(" ").toLowerCase();
    return searchableText.includes(query);
  });

  renderFoods(state.filteredFoods, query);
}

function clearSearch() {
  elements.searchInput.value = "";
  state.filteredFoods = [...state.foods];
  renderFoods(state.filteredFoods);
  elements.searchInput.focus();
}

function renderFoods(foods, query = "") {
  elements.results.innerHTML = foods.map(createFoodCard).join("");
  elements.resultsTitle.textContent = `Showing ${foods.length} food${foods.length === 1 ? "" : "s"}`;

  if (foods.length === 0) {
    const label = query ? `No foods matched "${query}". Try a broader search.` : "No foods found.";
    elements.noResults.textContent = label;
    elements.noResults.classList.remove("hidden");
  } else {
    elements.noResults.classList.add("hidden");
    elements.noResults.textContent = "";
  }
}

function createFoodCard(food) {
  return `
    <article class="card">
      <button class="card-image-button" type="button" data-food-id="${food.id}" aria-label="Open full nutrition details for ${food.name}">
        <img src="${food.image}" alt="${food.name}">
      </button>
      <div class="card-body">
        <div class="card-header">
          <div>
            <p class="card-region">${food.region}</p>
            <h3 class="card-title">${food.name}</h3>
          </div>
          <span class="card-serving">${food.serving}</span>
        </div>

        <p class="card-description">${food.description}</p>

        <div class="nutrition-grid">
          ${createNutritionItems(food)}
        </div>

        <div class="card-footer">
          <button class="card-link" type="button" data-food-id="${food.id}">View Details</button>
          <span class="source-inline">Image: Wikimedia Commons</span>
        </div>
      </div>
    </article>
  `;
}

function createNutritionItems(food) {
  return [
    ["Protein", `${formatNumber(food.protein)} g`],
    ["Carbs", `${formatNumber(food.carbs)} g`],
    ["Fat", `${formatNumber(food.fat)} g`],
    ["Fiber", `${formatNumber(food.fiber)} g`],
    ["Calories", `${formatNumber(food.calories)} kcal`]
  ]
    .map(([label, value]) => {
      return `
        <div class="nutrition-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `;
    })
    .join("");
}

function handleResultsClick(event) {
  const trigger = event.target.closest("[data-food-id]");
  if (!trigger) {
    return;
  }

  const foodId = trigger.getAttribute("data-food-id");
  openModal(foodId);
}

function openModal(foodId) {
  const food = state.foods.find((item) => item.id === foodId);
  if (!food) {
    return;
  }

  elements.modalFoodImage.src = food.image;
  elements.modalFoodImage.alt = food.name;
  elements.modalFoodRegion.textContent = food.region;
  elements.modalFoodName.textContent = food.name;
  elements.modalFoodDescription.textContent = food.description;
  elements.modalFoodServing.textContent = food.serving;
  elements.modalFoodCalories.textContent = `${formatNumber(food.calories)} kcal`;
  elements.modalNutritionGrid.innerHTML = createNutritionItems(food);
  elements.modalFoodSource.href = food.sourceUrl;

  elements.foodModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeModal() {
  elements.foodModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function handleModalClick(event) {
  if (event.target.matches("[data-close-modal='true']")) {
    closeModal();
  }
}

function handleKeydown(event) {
  if (event.key === "Escape" && !elements.foodModal.classList.contains("hidden")) {
    closeModal();
  }
}

function formatNumber(value) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}
