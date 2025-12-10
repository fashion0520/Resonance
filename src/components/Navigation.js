import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store';

const Navigation = () => {
  const location = useLocation();
  const { isLoggedIn, logout } = useAuthStore();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', label: '首頁', icon: '🏠' },
    { path: '/mood-diary', label: '心情日記', icon: '📔' },
    { path: '/study-match', label: '讀書配對', icon: '📚' },
    { path: '/profile', label: '個人檔案', icon: '👤' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl">🎵</span>
          <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            同頻
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                isActive(item.path)
                  ? 'bg-purple-100 text-purple-600 font-semibold'
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <button
              onClick={logout}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              登出
            </button>
          ) : (
            <Link
              to="/profile"
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              登入
            </Link>
          )}
        </div>
      </div>

      {/* 手機導航 */}
      <div className="md:hidden border-t bg-gray-50 flex justify-around">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center py-3 px-4 flex-1 transition-all ${
              isActive(item.path)
                ? 'bg-purple-100 text-purple-600 font-semibold'
                : 'text-gray-600'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
