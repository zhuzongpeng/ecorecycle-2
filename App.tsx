
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  // 从本地存储初始化认证状态，方便演示
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('is_auth') === 'true';
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('is_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('is_auth');
  };

  return (
    <Router>
      <div className="max-w-[430px] mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-xl relative overflow-x-hidden pb-20">
        <Routes>
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} 
          />
          
          <Route 
            path="/" 
            element={isAuthenticated ? <Home /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/booking" 
            element={isAuthenticated ? <Booking /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/orders" 
            element={isAuthenticated ? <Orders /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile" 
            element={isAuthenticated ? <Profile onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          
          {/* 兜底路由 */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        {isAuthenticated && <Navigation />}
      </div>
    </Router>
  );
};

export default App;
