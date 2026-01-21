
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  
  // Hide navigation on login screen
  if (location.pathname === '/login') return null;

  const navItems = [
    { path: '/', label: '首页', icon: 'home' },
    { path: '/booking', label: '预约回收', icon: 'calendar_month' },
    { path: '/orders', label: '回收记录', icon: 'receipt_long' },
    { path: '/profile', label: '我的', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-[#e5e7eb] dark:border-zinc-800 h-20 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => 
            `flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-zinc-400'
            }`
          }
        >
          <span className={`material-symbols-outlined ${location.pathname === item.path ? 'filled' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[10px] font-bold">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default Navigation;
