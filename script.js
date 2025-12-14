// getting elements
const recipeInput = document.getElementById("recipeInput");
const findBtn = document.getElementById("findBtn");
const recipeList = document.getElementById("recipeList");

// API url
const apiLink = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

// function to get recipes
async function getRecipes(searchText) {
  recipeList.innerHTML = "<p>Loading recipes...</p>";

  try {
    const res = await fetch(apiLink + searchText);
    const result = await res.json();

    recipeList.innerHTML = "";

    // if nothing found
    if (!result.meals) {
      recipeList.innerHTML = "<p>No recipes found</p>";
      return;
    }

    // loop recipes
    result.meals.forEach(item => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      card.innerHTML = `
        <img src="${item.strMealThumb}" alt="${item.strMeal}" loading="lazy">
        <div class="recipe-info">
          <h3>${item.strMeal}</h3>
          <a href="${item.strSource || item.strYoutube}" target="_blank">
            View Recipe →
          </a>
        </div>
      `;

      recipeList.appendChild(card);
    });

  } catch (err) {
    recipeList.innerHTML = "<p>Something went wrong</p>";
  }
}

// button click
findBtn.addEventListener("click", () => {
  const value = recipeInput.value.trim();
  if (value !== "") {
    getRecipes(value);
  }
});

// enter key support
recipeInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    findBtn.click();
  }
});
