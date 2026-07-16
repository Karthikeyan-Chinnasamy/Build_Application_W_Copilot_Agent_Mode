import mongoose from 'mongoose';
import { UserModel } from '../models/user.js';
import { TeamModel } from '../models/team.js';
import { ActivityModel } from '../models/activity.js';
import { LeaderboardModel } from '../models/leaderboard.js';
import { WorkoutModel } from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            UserModel.deleteMany({}),
            TeamModel.deleteMany({}),
            ActivityModel.deleteMany({}),
            LeaderboardModel.deleteMany({}),
            WorkoutModel.deleteMany({}),
        ]);
        const users = await UserModel.insertMany([
            {
                name: 'Ava Chen',
                email: 'ava.chen@octofit.com',
                age: 16,
                fitnessLevel: 'advanced',
                teamName: 'Lightning',
            },
            {
                name: 'Noah Patel',
                email: 'noah.patel@octofit.com',
                age: 15,
                fitnessLevel: 'intermediate',
                teamName: 'Storm',
            },
            {
                name: 'Mia Rodriguez',
                email: 'mia.rodriguez@octofit.com',
                age: 17,
                fitnessLevel: 'beginner',
                teamName: 'Lightning',
            },
        ]);
        const teams = await TeamModel.insertMany([
            {
                name: 'Lightning',
                sport: 'Cross Country',
                members: 3,
                score: 128,
            },
            {
                name: 'Storm',
                sport: 'Basketball',
                members: 2,
                score: 96,
            },
        ]);
        const activities = await ActivityModel.insertMany([
            {
                userId: users[0]._id,
                activityType: 'running',
                durationMinutes: 32,
                calories: 345,
                notes: 'Morning jog around the track',
            },
            {
                userId: users[1]._id,
                activityType: 'strength',
                durationMinutes: 45,
                calories: 280,
                notes: 'Upper body workout',
            },
            {
                userId: users[2]._id,
                activityType: 'walking',
                durationMinutes: 25,
                calories: 140,
                notes: 'After-school walk',
            },
        ]);
        await LeaderboardModel.insertMany([
            {
                userId: users[0]._id,
                points: 540,
                streak: 7,
                rank: 1,
            },
            {
                userId: users[1]._id,
                points: 490,
                streak: 5,
                rank: 2,
            },
            {
                userId: users[2]._id,
                points: 410,
                streak: 3,
                rank: 3,
            },
        ]);
        await WorkoutModel.insertMany([
            {
                name: 'HIIT Sprint Circuit',
                category: 'cardio',
                durationMinutes: 20,
                difficulty: 'moderate',
                target: 'endurance',
            },
            {
                name: 'Core Strength Builder',
                category: 'strength',
                durationMinutes: 15,
                difficulty: 'easy',
                target: 'core',
            },
            {
                name: 'Weekend Recovery Flow',
                category: 'mobility',
                durationMinutes: 18,
                difficulty: 'challenging',
                target: 'flexibility',
            },
        ]);
        console.log('Seed data inserted:', {
            users: users.length,
            teams: teams.length,
            activities: activities.length,
        });
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
