const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;

  if (codespaceName && typeof codespaceName === 'string' && codespaceName.trim()) {
    return `https://${codespaceName.trim()}-8000.app.github.dev`;
  }

  return 'http://localhost:8000';
};

const normalizeCollection = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && Array.isArray(payload.items)) {
    return payload.items;
  }

  if (payload && Array.isArray(payload.results)) {
    return payload.results;
  }

  if (payload && payload.data && Array.isArray(payload.data)) {
    return payload.data;
  }

  if (payload && Array.isArray(payload.users)) {
    return payload.users;
  }

  if (payload && Array.isArray(payload.teams)) {
    return payload.teams;
  }

  if (payload && Array.isArray(payload.activities)) {
    return payload.activities;
  }

  if (payload && Array.isArray(payload.leaderboard)) {
    return payload.leaderboard;
  }

  if (payload && Array.isArray(payload.workouts)) {
    return payload.workouts;
  }

  return [];
};

export async function fetchCollection(resource, onSuccess, onError) {
  try {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/${resource}/`, {
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const payload = await response.json();
    onSuccess(normalizeCollection(payload));
  } catch (error) {
    onError(error?.message || 'Unable to load data');
  }
}
