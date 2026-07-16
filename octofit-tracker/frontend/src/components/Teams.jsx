import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/api.js';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection('teams', setTeams, setError);
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Teams</h2>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <div className="list-group">
          {teams.map((team) => (
            <div key={team._id || team.id || team.name} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="h6 mb-1">{team.name}</h3>
                  <p className="mb-1 text-muted">{team.sport || 'Fitness team'}</p>
                </div>
                <span className="badge bg-success">{team.score || 0} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Teams;
