/**
 * BMR Calculation using Mifflin-St Jeor Equation
 */
export function calculateBMR(weight, height, age, gender) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

/**
 * TDEE (Total Daily Energy Expenditure) calculation based on activity level
 */
export function calculateTDEE(bmr, activityLevel) {
  const factors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    extra: 1.9,
  };
  return bmr * (factors[activityLevel] || 1.2);
}

/**
 * Target Calories based on Goal
 */
export function calculateTargetCalories(tdee, goal) {
  if (goal === 'lose') return tdee - 500;
  if (goal === 'gain') return tdee + 500;
  return tdee; // maintain
}

/**
 * Generate a basic meal plan based on target calories
 */
export function generateMealPlan(calories) {
  // Divisions: Breakfast 25%, Lunch 35%, Dinner 30%, Snacks 10%
  const bKcal = calories * 0.25;
  const lKcal = calories * 0.35;
  const dKcal = calories * 0.30;
  const sKcal = calories * 0.10;

  // Mock meal suggestions (can be expanded)
  const meals = {
    breakfast: [
      `Oatmeal with berries (${Math.round(bKcal * 0.6)} kcal)`,
      `2 Scrambled eggs with spinach (${Math.round(bKcal * 0.4)} kcal)`,
    ],
    lunch: [
      `Grilled chicken breast (${Math.round(lKcal * 0.5)} kcal)`,
      `Quinoa salad with chickpeas (${Math.round(lKcal * 0.3)} kcal)`,
      `Steamed broccoli (${Math.round(lKcal * 0.2)} kcal)`,
    ],
    dinner: [
      `Baked salmon / Tofu steak (${Math.round(dKcal * 0.6)} kcal)`,
      `Sweet potato mash (${Math.round(dKcal * 0.3)} kcal)`,
      `Mixed green salad (${Math.round(dKcal * 0.1)} kcal)`,
    ],
    snacks: [
      `Greek yogurt (${Math.round(sKcal * 0.7)} kcal)`,
      `A handful of almonds (${Math.round(sKcal * 0.3)} kcal)`,
    ],
  };

  return meals;
}

/**
 * Generate exercise suggestions based on the user's goal
 */
export function generateExercises(goal) {
  if (goal === 'lose') {
    return [
      { type: 'Cardio', title: 'High Intensity Interval Training (HIIT)', duration: '20-30 mins', freq: '3x weekly' },
      { type: 'Strength', title: 'Moderate Weight Lifting', duration: '45 mins', freq: '3x weekly' },
      { type: 'Lifestyle', title: 'Walking 10,000 steps', duration: 'Daily', freq: 'Daily' },
    ];
  } else if (goal === 'gain') {
    return [
      { type: 'Strength', title: 'Heavy Compound Lifts (Squats, Deadlifts)', duration: '60 mins', freq: '4x weekly' },
      { type: 'Cardio', title: 'Light Low-Impact Cardio', duration: '15 mins', freq: '2x weekly' },
      { type: 'Recovery', title: 'Yoga & Stretching', duration: '20 mins', freq: 'Daily' },
    ];
  } else {
    // Maintain
    return [
      { type: 'Mixed', title: 'Circuit Training', duration: '45 mins', freq: '3-4x weekly' },
      { type: 'Cardio', title: 'Steady State Cardio (Jogging/Swimming)', duration: '30 mins', freq: '2x weekly' },
      { type: 'Flexibility', title: 'Pilates or Yoga', duration: '30 mins', freq: '2x weekly' },
    ];
  }
}
