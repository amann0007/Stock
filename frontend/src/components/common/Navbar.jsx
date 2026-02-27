import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import ThemeContext from '../../context/ThemeContext';

const Navbar = () => {
  const { user, logout, isAdmin, isAuthenticated } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`${theme.bg} ${theme.text} shadow-lg border-b ${theme.border}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-500">
          📈 StockHub
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hover:text-blue-400">
                Dashboard
              </Link>
              <Link to="/user-panel" className="hover:text-blue-400">
                Trading
              </Link>
              {isAdmin && (
                <Link to="/admin-panel" className="hover:text-blue-400">
                  Admin Panel
                </Link>
              )}
              
              {/* Watchlist count */}
              <span className="text-sm bg-blue-500 px-3 py-1 rounded">
                Watchlist: {user?.watchlist?.length || 0}
              </span>


              {/* User info & logout */}
              <div className="flex items-center gap-4">
                <span className="text-sm">Hi, {user?.username}!</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-400">
                Login
              </Link>
              <Link to="/signup" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
