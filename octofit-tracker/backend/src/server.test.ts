import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp, getApiBaseUrl } from './server.js';

test('getApiBaseUrl returns a Codespaces URL when CODESPACE_NAME is set', () => {
  process.env.CODESPACE_NAME = 'octofit-demo';

  assert.equal(getApiBaseUrl(8000), 'https://octofit-demo-8000.app.github.dev');
});

test('getApiBaseUrl falls back to localhost when no Codespace is present', () => {
  delete process.env.CODESPACE_NAME;

  assert.equal(getApiBaseUrl(8000), 'http://localhost:8000');
});

test('createApp exposes the expected API routes', () => {
  const app = createApp();
  const routes = (app._router?.stack ?? [])
    .filter((layer: { route?: { path?: string | string[] } }) => layer.route)
    .flatMap((layer: { route: { path?: string | string[] } }) => {
      const paths = layer.route.path;
      return Array.isArray(paths) ? paths : [paths];
    })
    .filter(Boolean) as string[];

  assert.ok(routes.includes('/api/health'));
  assert.ok(routes.includes('/api/users'));
  assert.ok(routes.includes('/api/teams'));
  assert.ok(routes.includes('/api/activities'));
  assert.ok(routes.includes('/api/leaderboard'));
  assert.ok(routes.includes('/api/workouts'));
  assert.ok(routes.includes('/api/config'));
});
