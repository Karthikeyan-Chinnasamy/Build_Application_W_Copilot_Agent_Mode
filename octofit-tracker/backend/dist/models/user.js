import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    age: { type: Number, required: true, min: 10 },
    fitnessLevel: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
    teamName: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now },
});
export const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
