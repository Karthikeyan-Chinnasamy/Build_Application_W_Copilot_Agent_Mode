import express from 'express';
import cors from 'cors';
import './config/database.js';
import { UserModel } from './models/user.js';
import { TeamModel } from './models/team.js';
import { ActivityModel } from './models/activity.js';
import { LeaderboardModel } from './models/leaderboard.js';
import { WorkoutModel } from './models/workout.js';

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(cors());
app.use(express.json());

export function getApiBaseUrl(portOverride: number | string = port): string {
  const normalizedPort = Number(portOverride) || 8000;
  const codespaceName = process.env.CODESPACE_NAME || process.env.CODESPACES_NAME;

  return codespaceName
    ? `https://${codespaceName}-${normalizedPort}.app.github.dev`
    : `http://localhost:${normalizedPort}`;
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'OctoFit Tracker API is running',
    port,
    apiBaseUrl: getApiBaseUrl(port),
  });
});

app.get(['/api/users', '/api/users/'], async (_req, res) => {
  const users = await UserModel.find({}).lean();
  res.json({ items: users, count: users.length });
});

app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
  const teams = await TeamModel.find({}).lean();
  res.json({ items: teams, count: teams.length });
});

app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
  const activities = await ActivityModel.find({}).populate('userId').lean();
  res.json({ items: activities, count: activities.length });
});

app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
  const leaderboard = await LeaderboardModel.find({}).populate('userId').lean();
  res.json({ items: leaderboard, count: leaderboard.length });
});

app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
  const workouts = await WorkoutModel.find({}).lean();
  res.json({ items: workouts, count: workouts.length });
});

app.get('/api/config', (_req, res) => {
  res.json({ apiBaseUrl: getApiBaseUrl(port), port });
});

export function createApp() {
  return app;
}

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

export { app, port };
