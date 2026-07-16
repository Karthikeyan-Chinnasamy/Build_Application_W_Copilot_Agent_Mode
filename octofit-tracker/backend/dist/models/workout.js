import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    difficulty: { type: String, required: true, enum: ['easy', 'moderate', 'challenging'] },
    target: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
});
export const WorkoutModel = mongoose.models.Workout || mongoose.model('Workout', workoutSchema);
