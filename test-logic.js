
// Mocking the data from main.js and tamilFoods.js for testing
const tamilFoodByAge = {
    adult: { recommended: ['Ragi', 'Moringa'], benefits: 'General health' }
};
const tamilFoodsByCondition = {
    diabetes: ['Amla', 'Fenugreek']
};

function generateRecommendations(gender, age, weight, height, activityLevel, healthGoal, bmi, healthConditions) {
    const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        very: 1.725,
        extra: 1.9
    };

    const heightCm = height * 100;
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * heightCm) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * heightCm) - (5 * age) - 161;
    }

    let tdee = bmr * activityMultipliers[activityLevel];
    let targetCalories = tdee;
    let proteinGrams, carbsGrams, fatsGrams;

    if (healthGoal === 'loss') {
        targetCalories = tdee - 500;
        proteinGrams = weight * 2.0;
        fatsGrams = weight * 0.8;
    } else if (healthGoal === 'gain') {
        targetCalories = tdee + 300;
        proteinGrams = weight * 2.2;
        fatsGrams = weight * 1.0;
    } else {
        proteinGrams = weight * 1.6;
        fatsGrams = weight * 0.9;
    }
    carbsGrams = (targetCalories - (proteinGrams * 4) - (fatsGrams * 9)) / 4;

    return {
        calories: Math.round(targetCalories),
        protein: Math.round(proteinGrams),
        carbs: Math.round(carbsGrams),
        fats: Math.round(fatsGrams),
        conditions: healthConditions
    };
}

const profile = {
    gender: 'male',
    age: 25,
    weight: 70,
    height: 1.75, // in meters
    activityLevel: 'moderate',
    healthGoal: 'maintain',
    healthConditions: ['diabetes']
};

const bmi = (profile.weight / (profile.height * profile.height)).toFixed(1);
const results = generateRecommendations(
    profile.gender, profile.age, profile.weight, profile.height,
    profile.activityLevel, profile.healthGoal, bmi, profile.healthConditions
);

console.log('--- Yoga App Logic Test ---');
console.log('Profile:', profile);
console.log('BMI:', bmi);
console.log('Results:', results);
