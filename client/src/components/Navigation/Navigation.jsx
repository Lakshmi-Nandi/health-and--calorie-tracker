import './Navigation.css';

const Navigation = ({ user, onLogout, currentPage, onNavigate }) => {
  return (
    <nav className="navbar-wrapper">
      <div className="navbar-content">
        <div className="navbar-logo">💚 Health and Calorie Tracker</div>

        <div className="navbar-links">
          <button 
            className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-btn ${currentPage === 'log-food' ? 'active' : ''}`}
            onClick={() => onNavigate('log-food')}
          >
            Log Food
          </button>
          {/* ✅ NEW: Profile Link */}
          <button 
            className={`nav-btn ${currentPage === 'profile' ? 'active' : ''}`}
            onClick={() => onNavigate('profile')}
          >
            Profile
          </button>
        </div>

        <div className="navbar-user-section">
          <span className="navbar-username">{user?.name || 'User'}</span>
          <button 
            className="nav-btn logout-btn"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
