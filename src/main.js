import './style.css'
import { tamilTraditionalFoods, tamilFoodByAge, tamilFoodsByCondition } from './tamilFoods.js'
import { translations } from './translations.js'

let currentLang = 'en';

// Helper for translations
function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

const dietData = {
  child: {
    underweight: {
      desc: "Energy-dense nutrient-rich diet to support growth and healthy weight gain.",
      components: {
        carbs: "Whole grains, oats, brown rice, potatoes.",
        proteins: "Eggs, chicken, lentils, paneer, nuts.",
        fats: "Ghee, butter, avocado, whole milk.",
        fiber: "Apple, berries, carrots, peas.",
        vitamins: "Vitamin D (sunlight/fortified), Vitamin A.",
        minerals: "Calcium for bones (milk/cheese), Iron (spinach).",
        water: "1.5L daily, include coconut water."
      },
      meals: [
        { time: "Breakfast", menu: "Peanut butter toast + Whole milk with honey." },
        { time: "Lunch", menu: "Dal Khichdi with extra ghee + Curd + Steamed veggies." },
        { time: "Snack", menu: "Handful of almonds and walnuts + Fruit salad." },
        { time: "Dinner", menu: "Paneer paratha + Sautéed carrots." }
      ]
    },
    normal: {
      desc: "Balanced nutrition to maintain steady growth and high activity levels.",
      components: {
        carbs: "Whole wheat chapati, corn, sweet potatoes.",
        proteins: "Soya chunks, eggs, fish, pulses.",
        fats: "Olive oil, seeds, moderate dairy.",
        fiber: "Leafy greens, citrus fruits.",
        vitamins: "Vitamin C (amla, citrus), B-complex.",
        minerals: "Zinc and Magnesium (nuts/seeds).",
        water: "1.5L - 2L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Oatmeal with sliced bananas and seeds." },
        { time: "Lunch", menu: "Rotis with mixed veg curry and sprouts salad." },
        { time: "Snack", menu: "Roasted makhana or a seasonal fruit." },
        { time: "Dinner", menu: "Grilled chicken or Tofu stir-fry with rice." }
      ]
    },
    overweight: {
      desc: "Fiber-rich, portion-controlled diet to manage weight while ensuring growth.",
      components: {
        carbs: "Millet, quinoa, less refined sugar.",
        proteins: "Boiled legumes, grilled tofu, egg whites.",
        fats: "Omega-3 (flax seeds), limited saturated fat.",
        fiber: "Cucumber, broccoli, sprout salad.",
        vitamins: "Beta-carotene (papaya, carrots).",
        minerals: "Potassium (banana), Calcium.",
        water: "2L daily, avoid sugary drinks."
      },
      meals: [
        { time: "Breakfast", menu: "Moong dal chilla with green chutney." },
        { time: "Lunch", menu: "Large bowl of salad + Small portion of brown rice and dal." },
        { time: "Snack", menu: "Buttermilk or a bowl of papaya." },
        { time: "Dinner", menu: "Vegetable soup + Sautéed mushrooms/veggies." }
      ]
    }
  },
  teen: {
    underweight: {
      desc: "High-protein, high-calorie healthy options for athletic teens and growth.",
      components: {
        carbs: "Sweet potatoes, bananas, oats, pasta.",
        proteins: "Greek yogurt, chicken breast, lean beef, beans.",
        fats: "Peanut butter, avocado, nuts, olive oil.",
        fiber: "Smoothies with berries and spinach.",
        vitamins: "Vitamin D for growth, B12 for energy.",
        minerals: "Calcium and Iron for bone/blood health.",
        water: "2.5L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Eggs on toast + Banana smoothie." },
        { time: "Lunch", menu: "Grilled chicken sandwich + Sweet potato fries." },
        { time: "Snack", menu: "Handful of dry fruits + Yogurt." },
        { time: "Dinner", menu: "Spaghetti with meat/lentil sauce + Garlic bread." }
      ]
    },
    normal: {
      desc: "High protein and calcium to support puberty and muscle development.",
      components: {
        carbs: "Millet, oats, sweet potato.",
        proteins: "Greek yogurt, lean meats, beans, whey or plant protein.",
        fats: "Nuts, seeds, olive oil.",
        fiber: "Whole fruits, chia seeds.",
        vitamins: "B12 and D for energy and mood.",
        minerals: "Iron (essential for growing teens), Calcium.",
        water: "2.5L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Smoothie bowl with protein powder, berries, and nuts." },
        { time: "Lunch", menu: "Whole wheat wrap with chicken/tofu and hummus." },
        { time: "Snack", menu: "Boiled egg or roasted chickpeas." },
        { time: "Dinner", menu: "Grilled fish/Paneer with quinoa and asparagus." }
      ]
    },
    overweight: {
      desc: "Hydration and protein-focused calorie deficit for healthy weight management.",
      components: {
        carbs: "Cauliflower rice, zucchini noodles, multi-grain.",
        proteins: "Tuna, grilled chicken, egg whites, soya.",
        fats: "Flaxseed oil, walnut, small amount of cheese.",
        fiber: "Psyllium husk, high volume salads.",
        vitamins: "Vitamin C and A for skin and immunity.",
        minerals: "Zinc and Magnesium for recovery.",
        water: "3L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Green smoothie with protein scoop." },
        { time: "Lunch", menu: "Grilled salmon/tofu with huge salad bowl." },
        { time: "Snack", menu: "Air-popped popcorn or cucumber sticks." },
        { time: "Dinner", menu: "Clear vegetable soup + Steamed fish/soya chunks." }
      ]
    }
  },
  adult: {
    underweight: {
      desc: "Calorie-dense healthy fats and complex carbs for muscle gain.",
      components: {
        carbs: "Potatoes, rice, whole wheat, bananas.",
        proteins: "Red meat in moderation, chicken, lentils, paneer.",
        fats: "Full-fat dairy, avocado, oils.",
        fiber: "Broccoli, beans, whole grains.",
        vitamins: "Complete Multi-vitamin profile.",
        minerals: "Iron, Zinc, Magnesium.",
        water: "3L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Cheese omelet + Avocado toast + Juice." },
        { time: "Lunch", menu: "Chicken Biryani (mild) + Raitha + Salad." },
        { time: "Snack", menu: "Protein bar or Fruit with nut butter." },
        { time: "Dinner", menu: "Steak/Paneer curry + 2 Rotis + Dal." }
      ]
    },
    normal: {
      desc: "Maintenance and preventive health focused balanced diet.",
      components: {
        carbs: "Complex carbs, avoid white bread/sugar.",
        proteins: "Fish, lean meat, lentils, tofu.",
        fats: "Monounsaturated fats (canola/olive oil).",
        fiber: "30g+ daily via veggies and grains.",
        vitamins: "Multi-colored veggies for antioxidants.",
        minerals: "Selenium, Magnesium (pumpkin seeds).",
        water: "3L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Multigrain paratha or Avocado toast." },
        { time: "Lunch", menu: "Large portion of salad + Brown rice + Chickpea curry." },
        { time: "Snack", menu: "Green tea + Walnuts." },
        { time: "Dinner", menu: "Light vegetable soup + Steamed fish or Paneer steak." }
      ]
    },
    overweight: {
      desc: "Metabolism-boosting, low-carb healthy diet for weight reduction.",
      components: {
        carbs: "Oats, minor portion of brown rice.",
        proteins: "Egg whites, sprouts, clear fish soup.",
        fats: "Omega-3, minimal added oil.",
        fiber: "Raw veggies, leafy greens.",
        vitamins: "Concentrated green juice vitamins.",
        minerals: "Iodine and Selenium for Thyroid health.",
        water: "3.5L daily."
      },
      meals: [
        { time: "Breakfast", menu: "Steel-cut oats with green apple." },
        { time: "Lunch", menu: "Boiled lentils + Large spinach salad." },
        { time: "Snack", menu: "10 Almonds + Jasmine tea." },
        { time: "Dinner", menu: "Grilled zucchini and bell peppers + Lemon chicken/tofu." }
      ]
    }
  },
  senior: {
    normal: {
      desc: "Nutrient-dense, easy to digest, focus on bone and heart health.",
      components: {
        carbs: "Oats, soft brown rice, dalia.",
        proteins: "Moong dal, soft tofu, fish, yogurt.",
        fats: "Ghee in moderation, flaxseed oil.",
        fiber: "Soft cooked vegetables, stewed apples.",
        vitamins: "Vitamin D3 and K2.",
        minerals: "Calcium (Curd), Magnesium.",
        water: "2L daily (sips throughout the day)."
      },
      meals: [
        { time: "Breakfast", menu: "Vegetable Dalia or Soft Oats with almond milk." },
        { time: "Lunch", menu: "Rice with Dal soup and curd." },
        { time: "Snack", menu: "Glass of turmeric milk or coconut water." },
        { time: "Dinner", menu: "Khichdi or Steamed vegetables with soup." }
      ]
    }
  }
};

const getPlan = (ageGroup, category) => {
  const group = dietData[ageGroup] || dietData.adult;
  return group[category] || group.normal;
};

const specializedDiets = {
  diabetic: {
    desc: "Low-Glycemic Index (GI) diet to stabilize blood sugar levels. Focus on fiber and lean protein.",
    components: {
      carbs: "Steel-cut oats, quinoa, brown rice, whole wheat grain.",
      proteins: "Lentils, chickpeas, tofu, oily fish, skinless chicken.",
      fats: "Extra virgin olive oil, walnuts, flaxseeds.",
      fiber: "Fenugreek seeds, bitter gourd, leafy greens, broccoli.",
      vitamins: "B-vitamins, Vitamin C (Amla).",
      minerals: "Chromium, Magnesium (seeds).",
      water: "2.5L daily."
    },
    meals: [
      { time: "Breakfast", menu: "Ragi/Millet Kanji or Oats with cinnamon." },
      { time: "Lunch", menu: "Small portion of brown rice + Double portion of green vegetables." },
      { time: "Snack", menu: "Roasted Chana or 1 Apple." },
      { time: "Dinner", menu: "2 Whole wheat rotis + Dal + Cucumber salad." }
    ]
  },
  heart: {
    desc: "Low-sodium, heart-healthy (DASH) diet to manage BP and cholesterol.",
    components: {
      carbs: "Soluble fiber from oats, barley, and fruits.",
      proteins: "Salmon, beans, peas, lean poultry.",
      fats: "Avocado, olive oil, unsalted nuts.",
      fiber: "Berries, carrots, sprouts.",
      vitamins: "Vitamin E, Antioxidants.",
      minerals: "Potassium (banana), Low Sodium (<1500mg).",
      water: "2L - 2.5L daily."
    },
    meals: [
      { time: "Breakfast", menu: "Oatmeal with blueberries and walnuts." },
      { time: "Lunch", menu: "Grilled fish or Tofu with steamed asparagus and quinoa." },
      { time: "Snack", menu: "Low-fat yogurt or a small banana." },
      { time: "Dinner", menu: "Lentil soup + Vegetable stir-fry (no added salt)." }
    ]
  },
  renal: {
    desc: "Controlled protein, phosphorus, and potassium for kidney health.",
    components: {
      carbs: "White rice, pasta (refined is sometimes better in renal cases).",
      proteins: "Small portions of high-quality protein (egg whites).",
      fats: "Canola oil, butter (limited).",
      fiber: "Cabbage, cauliflower, red grapes.",
      vitamins: "Specific Renal Multivitamin.",
      minerals: "Low Phosphorus, Low Potassium.",
      water: "Controlled amount (consult doctor)."
    },
    meals: [
      { time: "Breakfast", menu: "Egg white omelet + Toast." },
      { time: "Lunch", menu: "Cauliflower curry + White rice + Boiled vegetables." },
      { time: "Snack", menu: "Red grapes or a small apple." },
      { time: "Dinner", menu: "Grilled chicken (small portion) + Steamed green beans." }
    ]
  },
  soft: {
    desc: "Nutrient-dense, easy to chew and digest. Ideal for elderly/post-surgery.",
    components: {
      carbs: "Mashed potatoes, soft cooked rice, dalia.",
      proteins: "Moong dal soup, scrambled eggs, cottage cheese.",
      fats: "Ghee, avocado mash.",
      fiber: "Pureed vegetables, stewed apples.",
      vitamins: "Soft fruit smoothies.",
      minerals: "Calcium (Curd), Iron (Spinach soup).",
      water: "Sips throughout the day."
    },
    meals: [
      { time: "Breakfast", menu: "Soft Oats with milk or Vegetable Dalia." },
      { time: "Lunch", menu: "Curd rice with soft mashed dal." },
      { time: "Snack", menu: "Papaya or Custard." },
      { time: "Dinner", menu: "Khichdi or Steamed fish (flaked)." }
    ]
  }
};

// Global states
let deferredPrompt;
let appMode = 'bmi'; // 'bmi' or 'library'
let isSeniorMode = false;

const initApp = () => {
  if (isSeniorMode) document.body.classList.add('senior-mode');
  else document.body.classList.remove('senior-mode');

  document.querySelector('#app').innerHTML = `
  <div style="position: absolute; top: 20px; right: 20px; display: flex; gap: 10px;">
    <select id="langSelect" style="padding: 5px 10px; border-radius: 8px; border: 1px solid #ccc; background: white; cursor: pointer;">
      <option value="en" ${currentLang === 'en' ? 'selected' : ''}>English</option>
      <option value="ta" ${currentLang === 'ta' ? 'selected' : ''}>தமிழ் (Tamil)</option>
      <option value="te" ${currentLang === 'te' ? 'selected' : ''}>తెలుగు (Telugu)</option>
      <option value="hi" ${currentLang === 'hi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
    </select>
  </div>

  <header>
    <h1>${t('title')}</h1>
    <p>${t('subtitle')}</p>
  </header>

  <div class="mode-toggle">
    <button class="mode-btn ${appMode === 'bmi' ? 'active' : ''}" id="bmiModeBtn">Calculator</button>
    <button class="mode-btn ${appMode === 'library' ? 'active' : ''}" id="libraryModeBtn">${t('diet_library')}</button>
  </div>

  <div style="text-align: center; margin-bottom: 20px;">
    <label style="display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; font-size: 0.9rem;">
      <input type="checkbox" id="seniorToggle" ${isSeniorMode ? 'checked' : ''}> ${t('simple_mode')} 👴👵
    </label>
  </div>

  <div id="installBanner" style="display: none;">
    <p>${t('install_text')}</p>
    <button id="installBtn">${t('install_btn')}</button>
  </div>

  <div id="mainContent">
    ${appMode === 'bmi' ? renderBMICalculator() : renderDietLibrary()}
  </div>

  <div id="results" style="display: none;">
    <div class="bmi-badge">
      <span class="bmi-category" id="bmiCat">Normal</span>
      <span class="bmi-value" id="bmiVal">24.2</span>
    </div>

    <div id="dietDescription" style="margin-bottom: 20px; font-style: italic; color: var(--text-muted); text-align: center;"></div>

    <div class="section-title" style="margin-bottom: 20px; font-weight: 700; font-size: 1.2rem;">${t('seven_components')}</div>
    <div class="diet-plan" id="dietComponents"></div>

    <div class="meal-suggestions">
      <h2>${t('meal_plan')}</h2>
      <div class="meal-list" id="mealList"></div>
    </div>
    
    <div class="tamil-foods-section" style="margin-top: 40px; padding: 25px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); border-radius: 20px; color: white;">
      <h2 style="margin-bottom: 20px; text-align: center;">${t('tamil_section_title')}</h2>
      <p style="text-align: center; margin-bottom: 25px; font-style: italic;">${t('tamil_section_subtitle')}</p>
      <div id="tamilFoodsContent"></div>
    </div>
  </div>
  `;

  setupEventListeners();
  if (deferredPrompt) {
    document.getElementById('installBanner').style.display = 'flex';
  }
};

const renderBMICalculator = () => `
  <div class="input-section">
    <div class="input-grid">
      <div class="input-group">
        <label for="gender">${t('gender')}</label>
        <select id="gender">
          <option value="male">${t('male')}</option>
          <option value="female">${t('female')}</option>
        </select>
      </div>
      <div class="input-group">
        <label for="age">${t('age')}</label>
        <input type="number" id="age" placeholder="e.g. 25" value="25" min="1" max="120">
      </div>
      <div class="input-group">
        <label for="height">${t('height')}</label>
        <input type="number" id="height" placeholder="e.g. 170" value="170">
      </div>
      <div class="input-group">
        <label for="weight">${t('weight')}</label>
        <input type="number" id="weight" placeholder="e.g. 70" value="70">
      </div>
      <div class="input-group">
        <label for="activity">${t('activity')}</label>
        <select id="activityLevel">
          <option value="sedentary">${t('sedentary')}</option>
          <option value="light" selected>${t('light')}</option>
          <option value="moderate">${t('moderate')}</option>
          <option value="very">${t('very')}</option>
          <option value="extra">${t('extra')}</option>
        </select>
      </div>
      <div class="input-group">
        <label for="goal">${t('goal')}</label>
        <select id="healthGoal">
          <option value="loss">${t('loss')}</option>
          <option value="maintain" selected>${t('maintain')}</option>
          <option value="gain">${t('gain')}</option>
        </select>
      </div>
    </div>
    
    <div class="health-section" style="margin-top: 25px;">
      <h3 style="margin-bottom: 15px; color: var(--text-main);">${t('health_conditions')}</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="diabetes"> Diabetic</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="hypertension"> Hypertension</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="heart"> Heart Condition</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="thyroid"> Thyroid</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="pcos"> PCOS</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="lactose"> Lactose Intolerant</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="gluten"> Gluten-Free</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="health-condition" value="vegan"> Vegan/Vegetarian</label>
      </div>
      
      <h3 style="margin: 20px 0 15px 0; color: var(--text-main);">${t('surgeries')}</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="surgery-option" value="abdominal"> Abdominal Surgery</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="surgery-option" value="heart_surgery"> Heart Surgery</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="surgery-option" value="orthopedic"> Bone/Joint Surgery</label>
        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;"><input type="checkbox" class="surgery-option" value="minor"> Minor Surgery</label>
      </div>
    </div>
    
    <button id="calculateBtn" style="margin-top: 25px;">${t('generate_btn')}</button>
  </div>
`;

const renderDietLibrary = () => `
  <div class="precision-note">
    💡 ${t('precice_diet_note')}
  </div>
  <div class="library-grid">
    <div class="library-card" onclick="window.selectFromLibrary('diabetic')">
      <span class="icon">🩸</span>
      <h3>${t('diabetic')}</h3>
      <p>Research-backed glucose control meal plan.</p>
    </div>
    <div class="library-card" onclick="window.selectFromLibrary('heart')">
      <span class="icon">❤️</span>
      <h3>${t('heart')}</h3>
      <p>DASH: Low sodium, high potassium health plan.</p>
    </div>
    <div class="library-card" onclick="window.selectFromLibrary('renal')">
      <span class="icon">💧</span>
      <h3>${t('renal')}</h3>
      <p>Low phosphorus/potassium renal support diet.</p>
    </div>
    <div class="library-card" onclick="window.selectFromLibrary('soft')">
      <span class="icon">🥣</span>
      <h3>${t('soft')}</h3>
      <p>High nutrition, easy to swallow soft food plan.</p>
    </div>
    <div class="library-card" onclick="window.selectFromLibrary('senior')">
      <span class="icon">👵</span>
      <h3>${t('senior')}</h3>
      <p>Complete longevity plan for healthy aging.</p>
    </div>
  </div>
`;

window.selectFromLibrary = (key) => {
  let plan;
  if (key === 'senior') plan = dietData.senior.normal;
  else plan = specializedDiets[key];

  const recommendations = {
    age: 65,
    calories: 1800,
    protein: 80,
    carbs: 220,
    fats: 45,
    water: "2.5L",
    iron: "8mg",
    calcium: "1200mg",
    goalNote: "Precision Therapeutic Plan",
    healthNotes: [`💡 Precise nutrition for ${key.toUpperCase()} condition`],
    surgeryNotes: [],
    ageGroup: 'senior'
  };

  document.querySelector('#bmiCat').innerText = key.toUpperCase();
  document.querySelector('#bmiVal').innerText = "--";
  displayPlan(plan, recommendations, [], []);
  document.querySelector('#results').style.display = 'block';
  setTimeout(() => document.querySelector('#results').scrollIntoView({ behavior: 'smooth' }), 100);
};


const setupEventListeners = () => {
  const langSelect = document.querySelector('#langSelect');
  const installBtn = document.getElementById('installBtn');
  const bmiModeBtn = document.getElementById('bmiModeBtn');
  const libraryModeBtn = document.getElementById('libraryModeBtn');
  const seniorToggle = document.getElementById('seniorToggle');

  langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    initApp();
  });

  bmiModeBtn.addEventListener('click', () => {
    appMode = 'bmi';
    initApp();
  });

  libraryModeBtn.addEventListener('click', () => {
    appMode = 'library';
    initApp();
  });

  seniorToggle.addEventListener('change', (e) => {
    isSeniorMode = e.target.checked;
    initApp();
  });

  if (installBtn) {
    installBtn.addEventListener('click', () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(() => {
          deferredPrompt = null;
          document.getElementById('installBanner').style.display = 'none';
        });
      }
    });
  }

  const calculateBtn = document.querySelector('#calculateBtn');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
      const gender = document.querySelector('#gender').value;
      const age = parseInt(document.querySelector('#age').value);
      const height = parseFloat(document.querySelector('#height').value) / 100;
      const weight = parseFloat(document.querySelector('#weight').value);
      const activityLevel = document.querySelector('#activityLevel').value;
      const healthGoal = document.querySelector('#healthGoal').value;
      const healthConditions = Array.from(document.querySelectorAll('.health-condition:checked')).map(cb => cb.value);

      if (!height || !weight || !age || age < 1 || age > 120) {
        alert('Please enter valid age, height and weight');
        return;
      }

      let ageGroup = age < 13 ? 'child' : age < 19 ? 'teen' : age < 65 ? 'adult' : 'senior';
      const bmi = (weight / (height * height)).toFixed(1);
      let category = bmi < 18.5 ? 'underweight' : bmi < 25 ? 'normal' : bmi < 30 ? 'overweight' : 'obese';

      document.querySelector('#bmiVal').innerText = bmi;
      document.querySelector('#bmiCat').innerText = category.charAt(0).toUpperCase() + category.slice(1);

      const plan = getPlan(ageGroup, category === 'obese' ? 'overweight' : category);
      const recommendations = generateRecommendations(gender, age, ageGroup, weight, height, activityLevel, healthGoal, bmi, category, healthConditions, []);

      try {
        displayPlan(plan, recommendations, healthConditions, []);
        document.querySelector('#results').style.display = 'block';
        setTimeout(() => document.querySelector('#results').scrollIntoView({ behavior: 'smooth' }), 100);
      } catch (err) {
        console.error(err);
        alert('Error: ' + err.message);
      }
    });
  }
};

function generateRecommendations(gender, age, ageGroup, weight, height, activityLevel, healthGoal, bmi, category, healthConditions, surgeries) {
  const activityMultipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725, extra: 1.9 };
  const bmr = gender === 'male' ? (10 * weight) + (6.25 * height * 100) - (5 * age) + 5 : (10 * weight) + (6.25 * height * 100) - (5 * age) - 161;
  let tdee = bmr * activityMultipliers[activityLevel];
  let targetCalories = healthGoal === 'loss' ? tdee - 500 : healthGoal === 'gain' ? tdee + 300 : tdee;

  let proteinGrams = weight * (healthGoal === 'loss' ? 2.0 : healthGoal === 'gain' ? 2.2 : 1.6);
  let fatsGrams = weight * (healthGoal === 'loss' ? 0.8 : healthGoal === 'gain' ? 1.0 : 0.9);
  let carbsGrams = (targetCalories - (proteinGrams * 4) - (fatsGrams * 9)) / 4;

  const healthNotes = [];
  if (healthConditions.includes('diabetes')) healthNotes.push('🩺 Diabetes: Focus on low-GI carbs, avoid refined sugars');
  if (healthConditions.includes('hypertension')) healthNotes.push('🩺 Hypertension: Limit sodium to <2300mg/day');
  if (healthConditions.includes('heart')) healthNotes.push('🩺 Heart Health: Limit saturated fats, increase omega-3');
  if (healthConditions.includes('thyroid')) healthNotes.push('🩺 Thyroid: Ensure iodine & selenium');
  if (healthConditions.includes('pcos')) healthNotes.push('🩺 PCOS: Choose low-GI foods');
  if (healthConditions.includes('lactose')) healthNotes.push('🥛 Lactose-Free alternates required');
  if (healthConditions.includes('gluten')) healthNotes.push('🌾 Gluten-Free grain choices');
  if (healthConditions.includes('vegan')) healthNotes.push('🌱 Vegan: Supplement B12, focus on plant protein');

  const surgeryNotes = [];
  const surgeryInfo = {
    abdominal: { cause: "Appendicitis, hernia, etc.", advice: "Soft, low-fiber foods." },
    heart_surgery: { cause: "Artery/valve issues.", advice: "Extremely low-sodium." },
    orthopedic: { cause: "Fractures, joint wear.", advice: "High calcium & collagen-boosting foods." },
    minor: { cause: "Dental or cyst removal.", advice: "Hydration and light protein." }
  };
  surgeries.forEach(s => { if (surgeryInfo[s]) surgeryNotes.push(`🩹 **${s.toUpperCase()}**: ${surgeryInfo[s].cause} *Recovery:* ${surgeryInfo[s].advice}`); });

  return {
    calories: Math.round(targetCalories), protein: Math.round(proteinGrams), carbs: Math.round(carbsGrams), fats: Math.round(fatsGrams),
    iron: gender === 'female' && age < 50 ? '18mg' : '8mg', calcium: age > 50 ? '1200mg' : '1000mg',
    water: activityLevel.includes('very') ? '3-4L' : '2-3L',
    goalNote: healthGoal === 'loss' ? 'Low-calorie high volume' : healthGoal === 'gain' ? 'Post-workout focus' : 'Maintain patterns',
    healthNotes, surgeryNotes, age
  };
}

function displayPlan(plan, recommendations, healthConditions, surgeries) {
  let healthNotesHTML = '';
  if (recommendations.healthNotes.length > 0 || recommendations.surgeryNotes.length > 0) {
    healthNotesHTML = `
      <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 12px; margin-top: 15px;">
        <h4 style="margin: 0 0 10px 0; color: #856404;">${t('medical_guidelines')}</h4>
        ${recommendations.healthNotes.map(n => `<p style="margin: 5px 0; font-size: 0.95rem;">• ${n}</p>`).join('')}
        ${recommendations.surgeryNotes.map(n => `<p style="margin: 5px 0; color: #d97706; font-size: 0.95rem; border-top: 1px solid #fde68a; padding-top: 5px;">${n}</p>`).join('')}
      </div>`;
  }

  document.querySelector('#dietDescription').innerHTML = `
    <strong>${plan.desc}</strong><br>
    <p style="color: var(--text-muted); margin-top: 8px;">Age: ${recommendations.age} | Category: ${document.querySelector('#bmiCat').innerText}</p>
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 16px; margin-top: 15px;">
      <h3 style="margin: 0 0 15px 0;">${t('target_title')}</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 15px;">
        <div><strong>${t('calories')}:</strong><br>${recommendations.calories} ${t('kcal_day')}</div>
        <div><strong>${t('protein')}:</strong><br>${recommendations.protein}g/${t('day')}</div>
        <div><strong>${t('carbs')}:</strong><br>${recommendations.carbs}g/${t('day')}</div>
        <div><strong>${t('fats')}:</strong><br>${recommendations.fats}g/${t('day')}</div>
        <div><strong>${t('water')}:</strong><br>${recommendations.water}/${t('day')}</div>
        <div><strong>${t('iron')}:</strong><br>${recommendations.iron}/${t('day')}</div>
        <div><strong>${t('calcium')}:</strong><br>${recommendations.calcium}/${t('day')}</div>
      </div>
      <p style="margin: 15px 0 0 0; font-style: italic;">💡 ${recommendations.goalNote}</p>
    </div>
    ${healthNotesHTML}`;

  const comps = document.querySelector('#dietComponents');
  comps.innerHTML = '';
  const icons = { carbs: '🍞', proteins: '🍗', fats: '🥑', fiber: '🥦', vitamins: '💊', minerals: '🧂', water: '💧' };
  Object.entries(plan.components).forEach(([k, v]) => {
    const card = document.createElement('div');
    card.className = 'component-card';
    card.innerHTML = `<h3>${icons[k] || ''} ${k.toUpperCase()}</h3><p>${v}</p>`;
    comps.appendChild(card);
  });

  const meals = document.querySelector('#mealList');
  meals.innerHTML = '';
  plan.meals.forEach(m => {
    const item = document.createElement('div');
    item.className = 'meal-item';
    item.innerHTML = `<div class="meal-time">${m.time}</div><div class="meal-info">${m.menu}</div>`;
    meals.appendChild(item);
  });

  displayTamilFoods(recommendations.age, healthConditions, surgeries);
}

function displayTamilFoods(age, healthConditions, surgeries) {
  const cont = document.querySelector('#tamilFoodsContent');
  let group = age < 13 ? 'child' : age < 19 ? 'teen' : age < 65 ? 'adult' : 'senior';
  const ageFoods = tamilFoodByAge[group];

  let html = `
    <div style="background: rgba(255,255,255,0.15); padding: 20px; border-radius: 15px; margin-bottom: 20px;">
      <h3 style="margin-bottom: 10px;">${t('recommended_age')} (${age} years)</h3>
      <p style="margin-bottom: 10px;"><strong>${t('traditional_foods')}:</strong> ${ageFoods.recommended.join(', ')}</p>
      <p><strong>${t('benefits')}:</strong> ${ageFoods.benefits}</p>
    </div>`;

  if (healthConditions.length > 0 || surgeries.length > 0) {
    html += `<div style="background: rgba(255,255,255,0.15); padding: 20px; border-radius: 15px; margin-bottom: 20px;">
      <h3 style="margin-bottom: 15px;">${t('foods_for_recovery')}</h3>`;
    healthConditions.forEach(c => { if (tamilFoodsByCondition[c]) html += `<p><strong>${c}:</strong> ${tamilFoodsByCondition[c].join(', ')}</p>`; });
    if (surgeries.length > 0) html += `<p><strong>${t('recovery_foods')}:</strong> ${tamilFoodsByCondition['surgery'].join(', ')}</p>`;
    html += `</div>`;
  }

  html += `
    <details><summary>${t('ancient_millets')}</summary>
      <h4>Ragi (${tamilTraditionalFoods.millets.ragi.tamil})</h4><ul>${tamilTraditionalFoods.millets.ragi.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
      <h4>Kambu (${tamilTraditionalFoods.millets.kambu.tamil})</h4><ul>${tamilTraditionalFoods.millets.kambu.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    </details>
    <details><summary>${t('fermented_foods')}</summary>
      <h4>Koozh (${tamilTraditionalFoods.fermented.koozh.tamil})</h4><ul>${tamilTraditionalFoods.fermented.koozh.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    </details>
    <details><summary>${t('medicinal_leaves')}</summary>
      <h4>Moringa (${tamilTraditionalFoods.leaves.moringa.tamil})</h4><ul>${tamilTraditionalFoods.leaves.moringa.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    </details>`;

  cont.innerHTML = html;
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(console.error);
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (document.getElementById('installBanner')) document.getElementById('installBanner').style.display = 'flex';
});

initApp();
