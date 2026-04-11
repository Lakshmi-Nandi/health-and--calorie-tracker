import { useState, useEffect } from 'react';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './components/Dashboard/Dashboard';
import FoodLogForm from './components/FoodLog/FoodLogForm';
import Profile from './components/Profile/Profile';
import Navigation from './components/Navigation/Navigation';



function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      setPage('dashboard');
      loadUser();
    } else {
      setPage('login');
    }
  }, [token]);

  const loadUser = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/profile', {
        headers: { 'x-auth-token': token }
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data);
      }
    } catch (err) {
      console.error('Error loading user:', err);
      logout();
    }
  };

  const handleLogin = async (email, password) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        await loadUser();
        setPage('dashboard');
        return { success: true };
      } else {
        return { success: false, error: data.msg || 'Login failed' };
      }
    } catch (err) {
      console.error('Login error:', err);
      return { success: false, error: 'Connection error' };
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (name, email, password) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        await loadUser();
        setPage('dashboard');
        return { success: true };
      } else {
        return { success: false, error: data.msg || 'Registration failed' };
      }
    } catch (err) {
      console.error('Register error:', err);
      return { success: false, error: 'Connection error' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setPage('login');
  };

  const refreshDashboard = () => {
    loadUser();
  };

  return (
    <div className="app-container">
      {token && (
        <Navigation 
          user={user} 
          onLogout={logout}
          currentPage={page}
          onNavigate={setPage}
        />
      )}

      <main className="app-main">
        {page === 'login' && (
          <Login 
            onLogin={handleLogin}
            onSwitchToRegister={() => setPage('register')}
            loading={loading}
          />
        )}

        {page === 'register' && (
          <Register 
            onRegister={handleRegister}
            onSwitchToLogin={() => setPage('login')}
            loading={loading}
          />
        )}

        {page === 'dashboard' && user && (
          <Dashboard 
            user={user}
            token={token}
            onRefresh={refreshDashboard}
          />
        )}

        {page === 'log-food' && token && (
          <FoodLogForm 
            user={user}
            token={token}
            onSuccess={() => {
              refreshDashboard();
              setPage('dashboard');
            }}
          />
        )}
        
        {/* ✅ NEW: Profile Page */}
        {page === 'profile' && token && user && (
          <Profile 
            user={user}
            token={token}
            onRefresh={refreshDashboard}
          />
        )}
      </main>
    </div>
  );
}

export default App;
