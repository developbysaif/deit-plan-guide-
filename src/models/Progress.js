import mongoose from 'mongoose';

const ProgressSchema = new mongoose.Schema({
  userId: { type: String, required: false },
  weight: Number,
  date: { type: Date, default: Date.now },
});

export default mongoose.models.Progress || mongoose.model('Progress', ProgressSchema);
