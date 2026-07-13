let meals = [
    {
        name: "Chicken Curry",
        desc: "Rich and creamy Indian curry with tender chicken pieces",
        rating: "⭐4.7", prep: "20 min", cook: "30 min", serves: "4 people",
        ingredients: ["600g chicken breast, cubed", "1 cup plain yogurt", "2 tbsp tikka masala paste", "400ml coconut cream", "1 onion, diced", "4 cloves garlic, minced"],
        instructions: ["Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.", "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.", "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.", "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.", "Stir in coconut cream and remaining yogurt. Add chicken back to the pan."],
        nutrition: {calories: "450 kcal", protein: "38g", carbs: "24g", fat: "22g", fiber: "4g", sodium: "760mg"},
        tips: ["Use full-fat coconut cream for richer taste", "Garnish with fresh cilantro", "Serve with naan bread for best experience"],
        image: "images (1).webp"
    },
    {
        name: "Koshari",
        desc: "Egyptian national dish with rice, lentils, pasta and crispy onions",
        rating: "⭐4.9", prep: "15 min", cook: "40 min", serves: "6 people",
        ingredients: ["2 cups rice", "1 cup lentils", "200g pasta", "1 cup chickpeas", "Fried onions", "Tomato sauce", "Garlic and vinegar"],
        instructions: ["Boil lentils until tender but not mushy", "Cook rice with a little oil and salt", "Boil pasta and drain", "Make spicy tomato sauce with garlic", "Fry onions until crispy golden", "Mix everything and top with sauce"],
        nutrition: {calories: "520 kcal", protein: "18g", carbs: "95g", fat: "8g", fiber: "12g", sodium: "600mg"},
        tips: ["Crispy onions are the secret", "Add spicy sauce and vinegar on the side", "Don't overcook the lentils"],
        image: "images.webp"
    },
    {
        name: "Grilled Salmon",
        desc: "Healthy grilled salmon with lemon and herbs",
        rating: "⭐4.5", prep: "10 min", cook: "20 min", serves: "2 people",
        ingredients: ["2 salmon fillets", "1 lemon sliced", "2 tbsp olive oil", "Salt and pepper", "Fresh dill", "Garlic powder"],
        instructions: ["Preheat grill to medium heat", "Brush salmon with olive oil", "Season with salt, pepper and garlic", "Grill for 4-5 minutes each side", "Serve with lemon and dill"],
        nutrition: {calories: "380 kcal", protein: "42g", carbs: "2g", fat: "20g", fiber: "0g", sodium: "300mg"},
        tips: ["Don't overcook or it will be dry", "Use fresh dill for flavor", "Serve with steamed vegetables"],
        image: "images.jpg"
    }
];

let currentMeal = meals[0];

function showMeal(meal) {
    currentMeal = meal;
    document.getElementById('mealImage').src = meal.image;
    document.getElementById('mealDesc').innerText = meal.desc;
    document.getElementById('mealRating').innerText = meal.rating;
    document.getElementById('prepTime').innerText = meal.prep;
    document.getElementById('cookTime').innerText = meal.cook;
    document.getElementById('servings').innerText = meal.serves;
    showTab("ingredients");
}

function showTab(tab) {
    let content = "";

    if(tab === "ingredients") {
        content = "<ul class='list-unstyled'>";
        for(let i = 0; i < currentMeal.ingredients.length; i++) {
            content += `<li class="mb-2"><i class="fas fa-circle text-danger me-2" style="font-size:8px"></i> ${currentMeal.ingredients[i]}</li>`;
        }
        content += "</ul>";
    }

    if(tab === "instructions") {
        content = "";
        for(let i = 0; i < currentMeal.instructions.length; i++) {
            content += `<div class="d-flex mb-3"><div class="bg-danger text-white rounded me-3" style="width:30px; height:30px; text-align:center; line-height:30px; flex-shrink:0">${i+1}</div><p class="mb-0">${currentMeal.instructions[i]}</p></div>`;
        }
    }

    if(tab === "nutrition") {
        
        content = `
        <div class="row g-3">
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-fire text-warning me-2"></i> Calories</span> <b>${currentMeal.nutrition.calories}</b></div></div>
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-dumbbell text-primary me-2"></i> Protein</span> <b>${currentMeal.nutrition.protein}</b></div></div>
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-wheat-awn text-warning me-2"></i> Carbohydrates</span> <b>${currentMeal.nutrition.carbs}</b></div></div>
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-droplet text-danger me-2"></i> Fat</span> <b>${currentMeal.nutrition.fat}</b></div></div>
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-seedling text-success me-2"></i> Fiber</span> <b>${currentMeal.nutrition.fiber}</b></div></div>
            <div class="col-6"><div class="p-3 bg-light rounded d-flex justify-content-between"><span><i class="fas fa-box text-danger me-2"></i> Sodium</span> <b>${currentMeal.nutrition.sodium}</b></div></div>
        </div>`;
    }

    if(tab === "tips") {
        content = "<ul class='list-unstyled'>";
        for(let i = 0; i < currentMeal.tips.length; i++) {
            content += `<li class="mb-2"><i class="fas fa-lightbulb text-warning me-2"></i> ${currentMeal.tips[i]}</li>`;
        }
        content += "</ul>";
    }

    document.getElementById('tabContent').innerHTML = content;

    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.onclick = function() {
        showTab(this.dataset.tab);
    }
});

document.getElementById('randomBtn').onclick = function() {
    let num = Math.floor(Math.random() * meals.length);
    showMeal(meals[num]);
}

showMeal(currentMeal);