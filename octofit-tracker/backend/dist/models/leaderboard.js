import mongoose, { Schema } from 'mongoose';
const leaderboardSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    points: { type: Number, required: true, min: 0 },
    streak: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
    updatedAt: { type: Date, default: Date.now },
});
export const LeaderboardModel = mongoose.models.Leaderboard || mongoose.model('Leaderboard', leaderboardSchema);
