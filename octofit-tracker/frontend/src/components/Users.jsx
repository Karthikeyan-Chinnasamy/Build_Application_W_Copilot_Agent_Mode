import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/api.js';

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection('users', setUsers, setError);
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h4 mb-3">Users</h2>
        {error ? <div className="alert alert-danger">{error}</div> : null}
        <div className="list-group">
          {users.map((user) => (
            <div key={user._id || user.id || user.email} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h3 className="h6 mb-1">{user.name}</h3>
                  <p className="mb-1 text-muted">{user.email}</p>
                </div>
                <span className="badge bg-primary">{user.fitnessLevel || 'active'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Users;
