import mongoose, { Schema } from 'mongoose';
const teamSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true },
    sport: { type: String, required: true, trim: true },
    members: { type: Number, required: true, min: 1 },
    score: { type: Number, required: true, default: 0 },
    createdAt: { type: Date, default: Date.now },
});
export const TeamModel = mongoose.models.Team || mongoose.model('Team', teamSchema);
