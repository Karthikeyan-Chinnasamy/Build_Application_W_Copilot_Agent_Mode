import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  age: number;
  fitnessLevel: string;
  teamName?: string;
  createdAt: Date;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  age: { type: Number, required: true, min: 10 },
  fitnessLevel: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
  teamName: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export const UserModel: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
