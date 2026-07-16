import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  sport: string;
  members: number;
  score: number;
  createdAt: Date;
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true, unique: true, trim: true },
  sport: { type: String, required: true, trim: true },
  members: { type: Number, required: true, min: 1 },
  score: { type: Number, required: true, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const TeamModel: Model<ITeam> = mongoose.models.Team || mongoose.model<ITeam>('Team', teamSchema);
