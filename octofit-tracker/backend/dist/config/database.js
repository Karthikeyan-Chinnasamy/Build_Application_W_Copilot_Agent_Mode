import mongoose from 'mongoose';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const db = mongoose.connection;
async function connectToDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
    }
    catch (error) {
        console.warn('MongoDB connection unavailable; continuing without a database connection.', error);
    }
}
if (process.env.NODE_ENV !== 'test') {
    connectToDatabase();
}
db.on('error', (error) => {
    console.error('connection error:', error);
});
export default db;
