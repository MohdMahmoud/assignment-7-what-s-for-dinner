const meals = [
  {
    name: "Margherita Pizza",
    category: "Italian",
    level: "Intermediate",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85",
    rating: "4.9",
    reviews: "512",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    warning: true,
    ingredients: ["300g pizza dough","200g crushed tomatoes","250g fresh mozzarella","Fresh basil leaves","2 tablespoons olive oil","2 cloves garlic, minced","Salt and pepper to taste","Parmesan cheese for topping"],
    instructions: ["Let the pizza dough rise at room temperature for 30 minutes.","Preheat the oven to its highest temperature.","Spread the crushed tomatoes over the dough.","Add mozzarella, basil, olive oil, and garlic.","Bake for 10–12 minutes until the crust is golden.","Slice and serve immediately."],
    nutrition: {Calories:"680 kcal",Protein:"24g",Carbohydrates:"86g",Fat:"28g",Fiber:"4g",Sodium:"920mg"},
    tips: ["Use a pizza stone for a crispier crust.","Do not overload the pizza with sauce.","Add fresh basil after baking for the best flavor."]
  },
  {
    name: "Thai Green Curry",
    category: "Asian",
    level: "Intermediate",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=85",
    rating: "4.7",
    reviews: "312",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    warning: false,
    ingredients: ["2 tablespoons green curry paste","400ml coconut milk","300g chicken breast, sliced","1 red bell pepper, sliced","100g green beans","1 eggplant, cubed","2 tablespoons fish sauce","1 tablespoon palm sugar","Fresh Thai basil leaves"],
    instructions: ["Heat a little coconut milk in a wok.","Add curry paste and stir for one minute.","Add chicken and cook until lightly browned.","Pour in remaining coconut milk.","Add vegetables and simmer for 10 minutes.","Season with fish sauce and palm sugar; garnish with basil."],
    nutrition: {Calories:"420 kcal",Protein:"32g",Carbohydrates:"18g",Fat:"26g",Fiber:"5g",Sodium:"760mg"},
    tips: ["Use full-fat coconut milk for a richer sauce.","Taste before adding extra fish sauce.","Serve with jasmine rice."]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    category: "Italian",
    level: "Easy",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85",
    rating: "4.8",
    reviews: "234",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    warning: true,
    ingredients: ["400g spaghetti pasta","200g pancetta","4 large eggs","150g Parmesan cheese","3 cloves garlic","Salt and black pepper","Fresh parsley","Olive oil"],
    instructions: ["Cook spaghetti in salted boiling water.","Fry pancetta until crisp.","Whisk eggs and Parmesan together.","Drain pasta, reserving some cooking water.","Mix pasta with egg sauce away from direct heat.","Finish with pancetta, pepper, and parsley."],
    nutrition: {Calories:"520 kcal",Protein:"28g",Carbohydrates:"62g",Fat:"18g",Fiber:"3g",Sodium:"680mg"},
    tips: ["Use room temperature eggs for a smoother sauce.","Add pasta water gradually to loosen the sauce.","Never boil the sauce after adding eggs."]
  },
  {
    name: "Beef Tacos",
    category: "Mexican",
    level: "Easy",
    description: "Flavorful tacos with seasoned beef and fresh toppings",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=85",
    rating: "4.6",
    reviews: "189",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    warning: false,
    ingredients: ["500g ground beef","8 small tortillas","1 onion, diced","2 cloves garlic","2 teaspoons cumin","1 teaspoon smoked paprika","Tomatoes and lettuce","Cheddar cheese","Lime wedges"],
    instructions: ["Cook the onion and garlic until soft.","Add beef and brown thoroughly.","Season with cumin and paprika.","Warm tortillas in a dry pan.","Fill with beef and fresh toppings.","Serve with lime wedges."],
    nutrition: {Calories:"610 kcal",Protein:"35g",Carbohydrates:"48g",Fat:"30g",Fiber:"6g",Sodium:"740mg"},
    tips: ["Warm tortillas just before serving.","Drain excess fat from the beef.","Add salsa or lime for extra freshness."]
  }
];

let currentIndex = 0;
let currentTab = "ingredients";

function renderRecipe(index) {
  const meal = meals[index];
  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealImage").alt = meal.name;
  document.getElementById("rating").textContent = meal.rating;
  document.getElementById("reviews").textContent = `(${meal.reviews} reviews)`;
  document.getElementById("prepTime").textContent = meal.prepTime;
  document.getElementById("cookTime").textContent = meal.cookTime;
  document.getElementById("servings").textContent = meal.servings;
  document.getElementById("level").textContent = meal.level;
  document.getElementById("category").textContent = meal.category;
  document.getElementById("mealName").textContent = meal.name;
  document.getElementById("description").textContent = meal.description;
  document.getElementById("timeWarning").classList.toggle("hidden", !meal.warning);
  currentTab = "ingredients";
  document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.tab === "ingredients"));
  renderTab();
}

function renderTab() {
  const meal = meals[currentIndex];
  const content = document.getElementById("tabContent");
  if (currentTab === "ingredients") {
    content.innerHTML = `<div class="ingredient-grid">${meal.ingredients.map((item,i)=>`<div class="ingredient-item"><span class="number">${i+1}</span><span>${item}</span></div>`).join("")}</div>`;
  } else if (currentTab === "instructions") {
    content.innerHTML = meal.instructions.map((item,i)=>`<div class="step-item"><span>${i+1}</span><p>${item}</p></div>`).join("");
  } else if (currentTab === "nutrition") {
    content.innerHTML = `<div class="nutrition-grid">${Object.entries(meal.nutrition).map(([key,value])=>`<div class="nutrition-card"><strong>${value}</strong><span>${key}</span></div>`).join("")}</div>`;
  } else {
    content.innerHTML = meal.tips.map(tip=>`<div class="tip-item"><i class="fa-solid fa-circle-check"></i><span>${tip}</span></div>`).join("");
  }
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    currentTab = tab.dataset.tab;
    renderTab();
  });
});

document.getElementById("randomBtn").addEventListener("click", () => {
  let next;
  do { next = Math.floor(Math.random() * meals.length); } while (next === currentIndex);
  currentIndex = next;
  renderRecipe(currentIndex);
});

renderRecipe(0);
