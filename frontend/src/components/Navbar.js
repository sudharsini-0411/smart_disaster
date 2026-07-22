import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiHome, FiUser, FiLogOut, FiShield, FiUsers, FiMapPin } from 'react-icons/fi';
import NotificationCenter from './NotificationCenter';
import logo from '../background/What-is-a-disaster-recovery-plan-concept-image.webp';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { to: '/report', icon: FiMapPin, label: 'Report', show: user?.role === 'user' },
    { to: '/admin', icon: FiShield, label: 'Admin', show: user?.role === 'admin' },
    { to: '/ncc', icon: FiUsers, label: 'NCC', show: user?.role === 'ncc_team' },
    { to: '/nearby-teams', icon: FiUsers, label: 'Teams' },
    { to: '/profile', icon: FiUser, label: 'Profile' }
  ].filter(item => item.show !== false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-black/30 backdrop-blur-md shadow-lg border-b border-white/10 sticky top-0 z-40"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <img src={logo} alt="Logo" className="w-9 h-9 rounded-full object-cover shadow-lg border border-white/20" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smart Disaster Response
            </span>
          </motion.div>

          <div className="flex items-center space-x-6">
            {/* Navigation Items */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <motion.div key={item.to} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to={item.to}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg text-white hover:bg-white/10 hover:text-blue-300 transition-all duration-200"
                  >
                    <item.icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Notification Center */}
            <NotificationCenter />

            {/* User Info & Logout */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-gray-300 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <FiLogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center space-x-1 px-3 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 hover:text-blue-300 transition-colors text-sm"
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
