import { NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import Activities from './components/Activities.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Teams from './components/Teams.jsx';
import Users from './components/Users.jsx';
import Workouts from './components/Workouts.jsx';

const navItems = [
  { to: '/', label: 'Overview', end: true },
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
];

function App() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
                <div>
                  <h1 className="display-6 fw-bold mb-2">OctoFit Tracker</h1>
                  <p className="lead text-muted mb-0">
                    A React 19 presentation tier for the OctoFit multi-tier fitness application.
                  </p>
                </div>
                <div className="text-muted small">
                  VITE_CODESPACE_NAME must be defined in .env.local for Codespaces URLs.
                </div>
              </div>

              <nav className="nav nav-pills flex-wrap gap-2 mb-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <Routes>
                <Route path="/" element={
                  <div className="row g-4">
                    <div className="col-md-6">
                      <Users />
                    </div>
                    <div className="col-md-6">
                      <Teams />
                    </div>
                    <div className="col-md-6">
                      <Activities />
                    </div>
                    <div className="col-md-6">
                      <Leaderboard />
                    </div>
                    <div className="col-12">
                      <Workouts />
                    </div>
                  </div>
                } />
                <Route path="/users" element={<Users />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/workouts" element={<Workouts />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
