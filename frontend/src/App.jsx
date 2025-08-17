import React, { useState } from 'react';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('register');
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setCurrentView('login');
  };

  const renderView = () => {
    if (token) {
      return <Dashboard onLogout={handleLogout} />;
    }

    switch (currentView) {
      case 'register':
        return <RegisterForm onRegisterSuccess={() => setCurrentView('login')} />;
      case 'login':
        return <LoginForm onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setCurrentView('register')} />;
      default:
        return <RegisterForm onRegisterSuccess={() => setCurrentView('login')} />;
    }
  };

  return (
    <div className="app-container">
      {renderView()}
    </div>
  );
}

export default App;