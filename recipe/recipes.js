// --- Search Bar Functionality ---
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');
  if (searchInput && searchButton) {
    function searchRecipes() {
      const query = searchInput.value.trim().toLowerCase();
      if (!query) {
        // If search is empty, show all recipes
        showAllRecipes();
        return;
      }
      let results = [];
      Object.values(recipeDatabase).forEach(arr => {
        arr.forEach(recipe => {
          if (
            recipe.name.toLowerCase().includes(query) ||
            (recipe.description && recipe.description.toLowerCase().includes(query))
          ) {
            results.push(recipe);
          }
        });
      });
      const recipesContainer = document.getElementById('recipes-container');
      recipesContainer.innerHTML = '';
      if (results.length === 0) {
        recipesContainer.innerHTML = '<p class="no-recipes">No recipes found for your search.</p>';
      } else {
        results.forEach(recipe => {
          const recipeCard = createRecipeCard(recipe);
          recipesContainer.appendChild(recipeCard);
        });
      }
      document.querySelector('#recipes .section-title').textContent = 'Search Results';
    }
    searchButton.addEventListener('click', searchRecipes);
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') searchRecipes();
    });
  }
});
// First, let's create a sample recipe database
const recipeDatabase = {
    breakfast: [
      { id: 1, name: "Fluffy Pancakes", image: "../api/Fluffy Pancakes.jpg", prepTime: 20, difficulty: "Easy", description: "Light and fluffy pancakes served with maple syrup and fresh berries." },
      { id: 2, name: "Avocado Toast", image: "../api/Avacado Toast.jpg", prepTime: 10, difficulty: "Easy", description: "Whole grain toast topped with smashed avocado, poached egg, and red pepper flakes." },
      { id: 3, name: "Overnight Oats", image: "../api/Overnight Oats.jpg", prepTime: 5, difficulty: "Easy", description: "Oats soaked overnight with yogurt, chia seeds, and topped with fresh fruits." },
      { id: 4, name: "Breakfast Burrito", image: "../api/Breakfast Burritos.jpeg", prepTime: 15, difficulty: "Medium", description: "Scrambled eggs, black beans, cheese, and salsa wrapped in a warm tortilla." },
      { id: 5, name: "French Toast", image: "../api/French-Toast.jpg", prepTime: 15, difficulty: "Easy", description: "Thick slices of bread soaked in vanilla custard and grilled to perfection." }
    ],
    lunch: [
      { id: 6, name: "Quinoa Salad", image: "../api/Quinoa-Salad.jpg", prepTime: 25, difficulty: "Easy", description: "Protein-packed quinoa with roasted vegetables, feta cheese, and lemon vinaigrette." },
      { id: 7, name: "Turkey Club Sandwich", image: "../api/turkey club sandwhich.jpg", prepTime: 10, difficulty: "Easy", description: "Triple-decker sandwich with turkey, bacon, lettuce, tomato, and mayo." },
      { id: 8, name: "Butternut Squash Soup", image: "../api/Butternut-Squash-Soup-.jpg", prepTime: 40, difficulty: "Medium", description: "Creamy butternut squash soup with a hint of nutmeg and toasted pumpkin seeds." },
      { id: 9, name: "Chicken Caesar Wrap", image: "../api/Chicken-Caesar-Wrap.jpg", prepTime: 15, difficulty: "Easy", description: "Grilled chicken, romaine lettuce, parmesan, and Caesar dressing in a wrap." },
      { id: 10, name: "Mediterranean Pasta Salad", image: "../api/meditarranean pasta salad.jpg", prepTime: 20, difficulty: "Easy", description: "Pasta tossed with olives, cherry tomatoes, cucumber, feta, and Greek dressing." }
    ],
    dinner: [
      { id: 11, name: "Baked Salmon", image: "../api/baked salmon.jpg", prepTime: 30, difficulty: "Medium", description: "Salmon fillet baked with lemon, dill, and garlic, served with roasted asparagus." },
      { id: 12, name: "Beef Fry", image: "../api/Beef.jpg", prepTime: 25, difficulty: "Medium", description: "Tender beef strips stir-fried with colorful vegetables in a savory sauce." },
      { id: 13, name: "Vegetable Lasagna", image: "../api/lasagna.jpg", prepTime: 60, difficulty: "Hard", description: "Layers of pasta, roasted vegetables, ricotta, and marinara sauce baked to perfection." },
      { id: 14, name: "Lemon Herb Chicken", image: "../api/lemoan herb chicken.jpg", prepTime: 45, difficulty: "Medium", description: "Roasted chicken with a bright lemon and herb marinade, served with garlic mashed potatoes." },
      { id: 15, name: "Shrimp Scampi", image: "../api/shrimp scampi.jpg", prepTime: 20, difficulty: "Medium", description: "Succulent shrimp cooked in a garlic butter sauce, served over linguine." }
    ],
    dessert: [
      { id: 16, name: "Chocolate Lava Cake", image: "../api/Lava-Cake.jpg", prepTime: 25, difficulty: "Medium", description: "Decadent chocolate cake with a molten center, served with vanilla ice cream." },
      { id: 17, name: "Strawberry Cheesecake", image: "../api/Strawberry-Cheesecake.jpg", prepTime: 60, difficulty: "Hard", description: "Creamy cheesecake with a graham cracker crust and fresh strawberry topping." },
      { id: 18, name: "Apple Crumble", image: "../api/apple-crumble.jpg", prepTime: 45, difficulty: "Medium", description: "Warm spiced apples topped with a crisp oat and brown sugar streusel." },
      { id: 19, name: "Tiramisu", image: "../api/TIRAMISU.jpg", prepTime: 30, difficulty: "Medium", description: "Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream." },
      { id: 20, name: "Key Lime Pie", image: "../api/Key-Lime-Pie.jpg", prepTime: 40, difficulty: "Medium", description: "Tangy lime filling in a graham cracker crust, topped with whipped cream." }
    ],
    vegetarian: [
      { id: 21, name: "Mushroom Risotto", image: "../api/Risotto-Mushroom.jpg", prepTime: 40, difficulty: "Medium", description: "Creamy arborio rice cooked with mushrooms, white wine, and parmesan cheese." },
      { id: 22, name: "Eggplant Parmesan", image: "../api/eggplant-parmesan.jpg", prepTime: 60, difficulty: "Hard", description: "Breaded eggplant slices layered with marinara, mozzarella, and parmesan cheese." },
      { id: 23, name: "Lentil Shepherd's Pie", image: "../api/lentilshepherdspie.jpg", prepTime: 50, difficulty: "Medium", description: "Savory lentil and vegetable filling topped with creamy mashed potatoes." },
      { id: 24, name: "Spinach and Feta Stuffed Peppers", image: "../api/pinach and feta.jpg", prepTime: 35, difficulty: "Medium", description: "Bell peppers stuffed with a flavorful mixture of spinach, feta, rice, and herbs." },
      { id: 25, name: "Vegetable Curry", image: "../api/pinach and feta.jpg", prepTime: 30, difficulty: "Medium", description: "Mixed vegetables simmered in an aromatic curry sauce, served with basmati rice." }
    ]
  };
  
  // Wait for the DOM to be fully loaded
  document.addEventListener('DOMContentLoaded', function() {
    // Convert category cards to clickable buttons
    setupCategoryButtons();
    
    // Display initial recipes (all categories)
    showAllRecipes();
    
    // Setup the recipe modal functionality 
    setupRecipeModal();
  });
  
  // Function to set up category buttons
  function setupCategoryButtons() {
    // Get all category cards
    const categoryCards = document.querySelectorAll('.category-card');
    
    // Add click event listeners to each category card
    categoryCards.forEach(card => {
      card.style.cursor = 'pointer';
      
      card.addEventListener('click', function() {
        const category = this.dataset.category;
        
        // Update active state for category cards
        categoryCards.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        
        // Filter and show recipes for the selected category
        showRecipesByCategory(category);
        
        // Update category filter in the filter dropdown
        document.getElementById('category-filter').value = category;
        
        // Scroll to recipes section
        document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
      });
    });
    
    // Also hook up the category filter dropdown
    // Combined filter logic for category and prep time
    const categoryFilter = document.getElementById('category-filter');
    const timeFilter = document.getElementById('time-filter');

    function filterRecipes() {
      const category = categoryFilter.value;
      const time = timeFilter.value;
      let filteredRecipes = [];

      if (category === 'all') {
        // Combine all recipes
        Object.values(recipeDatabase).forEach(arr => filteredRecipes.push(...arr));
      } else {
        filteredRecipes = recipeDatabase[category] ? [...recipeDatabase[category]] : [];
      }

      // Filter by prep time
      if (time !== 'all') {
        filteredRecipes = filteredRecipes.filter(recipe => {
          if (time === 'quick') return recipe.prepTime < 30;
          if (time === 'medium') return recipe.prepTime >= 30 && recipe.prepTime <= 60;
          if (time === 'long') return recipe.prepTime > 60;
          return true;
        });
      }

      // Render filtered recipes
      const recipesContainer = document.getElementById('recipes-container');
      recipesContainer.innerHTML = '';
      if (filteredRecipes.length === 0) {
        recipesContainer.innerHTML = '<p class="no-recipes">No recipes found for this filter.</p>';
      } else {
        filteredRecipes.forEach(recipe => {
          const recipeCard = createRecipeCard(recipe);
          recipesContainer.appendChild(recipeCard);
        });
      }

      // Update section title
      let title = '';
      if (category === 'all') {
        title = 'All Recipes';
      } else {
        title = category.charAt(0).toUpperCase() + category.slice(1) + ' Recipes';
      }
      document.querySelector('#recipes .section-title').textContent = title;

      // Update active state for category cards
      categoryCards.forEach(c => {
        if (c.dataset.category === category) {
          c.classList.add('active');
        } else {
          c.classList.remove('active');
        }
      });
    }

    categoryFilter.addEventListener('change', filterRecipes);
    if (timeFilter) timeFilter.addEventListener('change', filterRecipes);
  }
  
  // Function to display recipes for a specific category
  function showRecipesByCategory(category) {
    const recipesContainer = document.getElementById('recipes-container');
    recipesContainer.innerHTML = '';
    
    const recipes = recipeDatabase[category] || [];
    
    if (recipes.length === 0) {
      recipesContainer.innerHTML = '<p class="no-recipes">No recipes found for this category.</p>';
      return;
    }
    
    recipes.forEach(recipe => {
      const recipeCard = createRecipeCard(recipe);
      recipesContainer.appendChild(recipeCard);
    });
    
    // Update section title to show the category
    const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
    document.querySelector('#recipes .section-title').textContent = `${categoryName} Recipes`;
  }
  
  // Function to display all recipes
  function showAllRecipes() {
    const recipesContainer = document.getElementById('recipes-container');
    recipesContainer.innerHTML = '';
    
    // Show some recipes from each category
    Object.keys(recipeDatabase).forEach(category => {
      // Get first 2 recipes from each category for the "All Recipes" view
      const recipes = recipeDatabase[category].slice(0, 2);
      
      recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesContainer.appendChild(recipeCard);
      });
    });
    
    // Reset section title
    document.querySelector('#recipes .section-title').textContent = 'All Recipes';
  }
  
  // Function to create a recipe card element
  function createRecipeCard(recipe) {
    const recipeCard = document.createElement('div');
    recipeCard.className = 'recipe-card';
    recipeCard.dataset.id = recipe.id;
    
    recipeCard.innerHTML = `
      <div class="recipe-image">
        <img src="${recipe.image}" alt="${recipe.name}">
        <span class="prep-time"><i class="far fa-clock"></i> ${recipe.prepTime} min</span>
      </div>
      <div class="recipe-info">
        <h3>${recipe.name}</h3>
        <p class="difficulty"><span class="${recipe.difficulty.toLowerCase()}">${recipe.difficulty}</span></p>
        <p class="description">${recipe.description}</p>
        <button class="view-recipe-btn">View Recipe</button>
      </div>
    `;
    
    // Add click event to view recipe button
    recipeCard.querySelector('.view-recipe-btn').addEventListener('click', function() {
      openRecipeModal(recipe);
    });
    
    return recipeCard;
  }
  
  // Function to set up the recipe modal
  function setupRecipeModal() {
    const modal = document.getElementById('recipe-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    // Close modal when clicking the close button
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(event) {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  }
  
  // Function to open recipe modal with details
  function openRecipeModal(recipe) {
    const modal = document.getElementById('recipe-modal');
    const modalContent = document.getElementById('modal-recipe-content');
    
    // Generate random ingredients and instructions for demo purposes
    const ingredients = generateRandomIngredients();
    const instructions = generateRandomInstructions();
    
    modalContent.innerHTML = `
      <div class="recipe-detail">
        <h2>${recipe.name}</h2>
        <div class="recipe-meta">
          <span><i class="far fa-clock"></i> Prep Time: ${recipe.prepTime} min</span>
          <span><i class="fas fa-signal"></i> Difficulty: ${recipe.difficulty}</span>
          <span><i class="fas fa-utensils"></i> Servings: 4</span>
        </div>
        <div class="recipe-detail-content">
          <div class="recipe-detail-image">
            <img src="${recipe.image}" alt="${recipe.name}">
          </div>
          <div class="recipe-description">
            <p>${recipe.description}</p>
          </div>
        </div>
        <div class="recipe-ingredients">
          <h3>Ingredients</h3>
          <ul>
            ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
          </ul>
        </div>
        <div class="recipe-instructions">
          <h3>Instructions</h3>
          <ol>
            ${instructions.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
        <div class="recipe-tips">
          <h3>Chef's Tips</h3>
          <p>For best results, bring all refrigerated ingredients to room temperature before starting. This ensures even cooking and better texture in the final dish.</p>
        </div>
      </div>
    `;
    
    modal.style.display = 'block';
  }
  
  // Helper function to generate random ingredients for demo
  function generateRandomIngredients() {
    const commonIngredients = [
      "2 tablespoons olive oil",
      "1 medium onion, finely chopped",
      "2 cloves garlic, minced",
      "1 teaspoon salt",
      "1/2 teaspoon black pepper",
      "1/4 cup fresh herbs, chopped",
      "2 tablespoons lemon juice",
      "1 cup vegetable broth",
      "3 tablespoons butter",
      "1/2 cup heavy cream"
    ];
    
    // Return 5-8 random ingredients
    return shuffleArray(commonIngredients).slice(0, 5 + Math.floor(Math.random() * 4));
  }
  
  // Helper function to generate random instructions for demo
  function generateRandomInstructions() {
    const commonInstructions = [
      "Prepare all ingredients before starting. Chop vegetables and measure all ingredients.",
      "Heat oil in a large pan over medium heat.",
      "Add onions and sauté until translucent, about 3-4 minutes.",
      "Add garlic and cook for another minute until fragrant.",
      "Season with salt and pepper to taste.",
      "Combine all ingredients in a bowl and mix well.",
      "Cook on medium heat for 10-15 minutes, stirring occasionally.",
      "Reduce heat and simmer for 5 minutes.",
      "Remove from heat and let rest for 5 minutes before serving.",
      "Garnish with fresh herbs and serve immediately."
    ];
    
    // Return 4-6 random instructions
    return shuffleArray(commonInstructions).slice(0, 4 + Math.floor(Math.random() * 3));
  }
  
  // Helper function to shuffle array elements
  function shuffleArray(array) {
    let currentIndex = array.length, randomIndex;
    
    // While there remain elements to shuffle
    while (currentIndex != 0) {
      // Pick a remaining element
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      
      // And swap it with the current element
      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    
    return array;
  }
  
  // Add CSS for active category and recipe cards
  document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
      .category-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      
      .category-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
      }
      
      .category-card.active {
        border: 3px solid #ff6b6b;
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
      }
      
      .recipe-card {
        transition: transform 0.3s ease;
      }
      
      .recipe-card:hover {
        transform: translateY(-5px);
      }
      
      .difficulty .easy {
        color: #4caf50;
      }
      
      .difficulty .medium {
        color: #ff9800;
      }
      
      .difficulty .hard {
        color: #f44336;
      }
    `;
    
    document.head.appendChild(style);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("recipes-container");
    recipeData.forEach(recipe => {
        const recipeCard = document.createElement("div");
        recipeCard.classList.add("recipe-card");
        recipeCard.innerHTML = `
            <h3>${recipe.title}</h3>
            <p><strong>Category:</strong> ${recipe.category}</p>
            <p><strong>Prep Time:</strong> ${recipe.prepTime} min</p>
            <p><strong>Rating:</strong> ⭐ ${recipe.rating}</p>
        `;
        container.appendChild(recipeCard);
    });
});
