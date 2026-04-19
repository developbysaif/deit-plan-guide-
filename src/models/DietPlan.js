import mongoose from 'mongoose';

const DietPlanSchema = new mongoose.Schema({
  userId: { type: String, required: false }, // Optional for MVP guest mode
  weight: Number,
  height: Number,
  age: Number,
  gender: String,
  goal: String,
  activityLevel: String,
  calories: Number,
  meals: {
    breakfast: [String],
    lunch: [String],
    dinner: [String],
    snacks: [String],
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.DietPlan || mongoose.model('DietPlan', DietPlanSchema);
