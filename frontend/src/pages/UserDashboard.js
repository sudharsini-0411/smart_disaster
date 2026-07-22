import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getAllDisasters } from '../services/api';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle, FiLoader } from 'react-icons/fi';

const statusIcon = { reported: '🔵', assigned: '🟣', in_progress: '🟡', resolved: '✅' };
const severityColor = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800'
};
const typeEmoji = { flood: '🌊', fire: '🔥', earthquake: '🌍', landslide: '⛰️', other: '⚠️' };

const EMERGENCY = [
  { icon: '🚒', label: 'Fire', number: '101', email: 'fire@ndrf.gov.in', color: 'red' },
  { icon: '🚑', label: 'Ambulance', number: '102', email: 'ambulance@health.gov.in', color: 'green' },
  { icon: '👮', label: 'Police', number: '100', email: 'police@gov.in', color: 'blue' },
  { icon: '📞', label: 'Emergency', number: '112', email: 'emergency@ndrf.gov.in', color: 'purple' }
];

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [myReports, setMyReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await getAllDisasters();
        const mine = (data.disasters || []).filter(
          d => d.reportedBy?._id === user?.id || d.reportedBy?._id === user?._id
        ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setMyReports(mine);
      } catch (error) {
        setMyReports([]);
      }
    };
    fetchReports();
  }, [user]);

  const stats = {
    total: myReports.length,
    pending: myReports.filter(d => d.status === 'reported').length,
    inProgress: myReports.filter(d => ['assigned', 'in_progress'].includes(d.status)).length,
    resolved: myReports.filter(d => d.status === 'resolved').length
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">

        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold text-white drop-shadow-2xl">
            👋 Welcome, {user?.name || 'User'}
          </h1>
          <p className="text-blue-200 mt-1">Stay safe. Report disasters. Track your reports.</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'My Reports', value: stats.total, icon: <FiAlertTriangle />, color: 'blue', border: 'border-blue-400' },
            { label: 'Pending', value: stats.pending, icon: <FiClock />, color: 'yellow', border: 'border-yellow-400' },
            { label: 'In Progress', value: stats.inProgress, icon: <FiLoader />, color: 'purple', border: 'border-purple-400' },
            { label: 'Resolved', value: stats.resolved, icon: <FiCheckCircle />, color: 'green', border: 'border-green-400' }
          ].map((s) => (
            <motion.div
              key={s.label}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`bg-black bg-opacity-30 backdrop-blur-md border-l-4 ${s.border} border border-white border-opacity-10 rounded-xl p-5 shadow-lg`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-white text-sm font-semibold">{s.label}</p>
                <span className="text-white text-opacity-70 text-xl">{s.icon}</span>
              </div>
              <p className="text-3xl font-bold text-white">{s.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-xl shadow-lg p-6 mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">⚡ Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { to: '/report', icon: '🚨', label: 'Report Disaster', bg: 'from-red-500 to-red-600' },
              { to: '/nearby-teams', icon: '🚑', label: 'Find Nearby Teams', bg: 'from-blue-500 to-blue-600' },
              { to: '/profile', icon: '👤', label: 'My Profile', bg: 'from-purple-500 to-purple-600' },
              { to: '/report', icon: '📍', label: 'Share Location', bg: 'from-green-500 to-green-600' }
            ].map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className={`bg-gradient-to-br ${action.bg} text-white rounded-xl p-4 text-center hover:scale-105 transition-transform shadow-lg`}
              >
                <div className="text-3xl mb-2">{action.icon}</div>
                <p className="text-sm font-semibold">{action.label}</p>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Emergency Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-xl p-6 mb-8 shadow-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="animate-pulse">🚨</span> Emergency Contacts
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {EMERGENCY.map((s) => (
              <div key={s.label} className="bg-white bg-opacity-10 rounded-lg p-3 text-center border border-white border-opacity-20">
                <div className="text-3xl mb-1">{s.icon}</div>
                <p className="text-white font-bold text-sm mb-2">{s.label}</p>
                <a
                  href={`tel:${s.number}`}
                  className="flex items-center justify-center gap-1 bg-white text-red-600 font-bold px-3 py-1.5 rounded-lg text-sm hover:bg-red-50 transition mb-2 w-full"
                >
                  <FiPhone className="text-xs" /> {s.number}
                </a>
                <a
                  href={`mailto:${s.email}?subject=URGENT: Disaster Emergency&body=I need immediate assistance.`}
                  className="flex items-center justify-center gap-1 bg-yellow-400 text-gray-900 font-semibold px-3 py-1.5 rounded-lg text-xs hover:bg-yellow-300 transition w-full"
                >
                  <FiMail className="text-xs" /> Email
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* My Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiAlertTriangle /> My Disaster Reports ({myReports.length})
            </h2>
            <Link
              to="/report"
              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-red-600 hover:to-red-700 transition shadow"
            >
              + New Report
            </Link>
          </div>

          {myReports.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-white text-opacity-70 text-lg mb-4">No disaster reports yet</p>
              <Link
                to="/report"
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition shadow-lg"
              >
                🚨 Report a Disaster
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myReports.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  className="bg-white bg-opacity-5 border border-white border-opacity-15 rounded-xl p-5 hover:bg-opacity-10 transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{typeEmoji[d.type] || '⚠️'}</span>
                      <div>
                        <h3 className="font-bold text-white capitalize">{d.type} Disaster</h3>
                        <p className="text-xs text-blue-200 flex items-center gap-1">
                          <FiClock className="text-xs" />
                          {new Date(d.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap justify-end">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${severityColor[d.severity]}`}>
                        {d.severity}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                        {statusIcon[d.status]} {d.status?.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-blue-100 flex items-start gap-1 mb-2">
                    <FiMapPin className="mt-0.5 flex-shrink-0" /> {d.address}
                  </p>

                  {d.description && (
                    <p className="text-sm text-blue-200 bg-white bg-opacity-5 rounded-lg p-3 mb-2 italic">
                      "{d.description}"
                    </p>
                  )}

                  {d.assignedTeam && (
                    <div className="bg-green-500 bg-opacity-20 border border-green-400 border-opacity-40 rounded-lg p-3 text-sm">
                      <p className="font-semibold text-green-300 mb-1">✅ Assigned Team: {d.assignedTeam.name}</p>
                      <div className="flex gap-4">
                        <a href={`tel:${d.assignedTeam.phone}`} className="text-blue-300 hover:underline flex items-center gap-1">
                          <FiPhone className="text-xs" /> {d.assignedTeam.phone}
                        </a>
                        {d.assignedTeam.email && (
                          <a href={`mailto:${d.assignedTeam.email}`} className="text-blue-300 hover:underline flex items-center gap-1">
                            <FiMail className="text-xs" /> Email Team
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
};

export default UserDashboard;
