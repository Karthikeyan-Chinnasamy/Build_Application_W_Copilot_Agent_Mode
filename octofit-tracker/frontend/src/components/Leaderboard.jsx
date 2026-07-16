import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/api.js';

function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection('leaderboard', setEntries, setError);
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Leaderboard</h2>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <div className="list-group">
          {entries.map((entry) => (
            <div key={entry._id || entry.rank} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">#{entry.rank || 1} {entry.userId?.name || entry.name || 'Runner'}</div>
                <div className="text-muted small">Streak: {entry.streak || 0}</div>
              </div>
              <span className="badge bg-warning text-dark">{entry.points || 0} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
