import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/api.js';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection('workouts', setWorkouts, setError);
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Workouts</h2>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <div className="list-group">
          {workouts.map((workout) => (
            <div key={workout._id || workout.id || workout.name} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="h6 mb-1">{workout.name}</h3>
                  <p className="mb-1 text-muted">{workout.target || workout.category || 'Fitness'}</p>
                </div>
                <span className="badge bg-secondary">{workout.durationMinutes || 0} min</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Workouts;
