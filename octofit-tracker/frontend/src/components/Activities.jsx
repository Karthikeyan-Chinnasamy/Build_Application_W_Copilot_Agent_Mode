import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/api.js';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection('activities', setActivities, setError);
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Activities</h2>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <div className="list-group">
          {activities.map((activity) => (
            <div key={activity._id || activity.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="h6 mb-1">{activity.activityType || 'Activity'}</h3>
                  <p className="mb-1 text-muted">{activity.notes || 'Logged activity'}</p>
                </div>
                <span className="badge bg-info text-dark">{activity.durationMinutes || 0} min</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Activities;
