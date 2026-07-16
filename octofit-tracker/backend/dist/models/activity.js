import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    activityType: { type: String, required: true, trim: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    calories: { type: Number, required: true, min: 0 },
    notes: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
});
export const ActivityModel = mongoose.models.Activity || mongoose.model('Activity', activitySchema);
