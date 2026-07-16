import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IWorkout extends Document {
  name: string;
  category: string;
  durationMinutes: number;
  difficulty: string;
  target: string;
  createdAt: Date;
}

const workoutSchema = new Schema<IWorkout>({
  name: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true, trim: true },
  durationMinutes: { type: Number, required: true, min: 1 },
  difficulty: { type: String, required: true, enum: ['easy', 'moderate', 'challenging'] },
  target: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export const WorkoutModel: Model<IWorkout> = mongoose.models.Workout || mongoose.model<IWorkout>('Workout', workoutSchema);
