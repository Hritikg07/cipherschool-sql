import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AssignmentList from './components/AssignmentList';
import AssignmentAttempt from './components/AssignmentAttempt';
import Login from './components/Login';
import Signup from './components/Signup';
import './styles/App.scss';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="app__header">
      <div className="app__header-content">
        <div className="app__header-left">
          <h1 className="app__title">CipherSQLStudio</h1>
          <p className="app__subtitle">Practice SQL Queries with Real-Time Feedback</p>
        </div>
        {isAuthenticated && (
          <div className="app__header-right">
            <span className="app__user-name">Welcome, {user?.name}</span>
            <button onClick={logout} className="app__logout-button">
              Logout
            </button>
          </div>
        )}
        {!isAuthenticated && (
          <div className="app__header-right">
            <Link to="/login" className="app__login-link">Login</Link>
            <Link to="/signup" className="app__signup-link">Sign Up</Link>
          </div>
        )}
      </div>
    </header>
  );
};

const AppContent = () => {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<AssignmentList />} />
          <Route path="/assignment/:id" element={<AssignmentAttempt />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;

