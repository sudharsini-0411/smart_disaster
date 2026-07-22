import React, { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem, findNearbyTeams } from '../services/mockData';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye, FiUsers, FiClock, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import StatsDashboard from '../components/StatsDashboard';
import AnimatedCounter from '../components/AnimatedCounter';
import LoadingSpinner from '../components/LoadingSpinner';

const ADMIN_TEAM = { phone: '7034283151', email: 'adminteam@gmail.com' };

const AdminDashboard = () => {
  const [disasters, setDisasters] = useState([]);
  const [selectedDisaster, setSelectedDisaster] = useState(null);
  const [nearbyTeams, setNearbyTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [noTeamAlerts, setNoTeamAlerts] = useState([]);
  const [showAlerts, setShowAlerts] = useState(true);

  useEffect(() => {
    loadDisasters();
    loadAlerts();
  }, []);

  const loadAlerts = () => {
    const alerts = getStorageItem('noTeamAlerts') || [];
    setNoTeamAlerts(alerts.filter(a => !a.handled));
  };

  const markAlertHandled = (alertId) => {
    const all = getStorageItem('noTeamAlerts') || [];
    setStorageItem('noTeamAlerts', all.map(a => a.id === alertId ? { ...a, handled: true } : a));
    loadAlerts();
    toast.success('Alert marked as handled!');
  };

  const assignAdminTeam = (alert) => {
    const adminTeam = {
      id: 'admin-team',
      name: 'Admin Personal Team',
      phone: ADMIN_TEAM.phone,
      email: ADMIN_TEAM.email
    };
    const all = getStorageItem('disasters') || [];
    setStorageItem('disasters', all.map(d =>
      d.id === alert.disasterId ? { ...d, status: 'assigned', assignedTeam: adminTeam, assignedAt: new Date().toISOString() } : d
    ));
    markAlertHandled(alert.id);
    loadDisasters();
    toast.success('Admin Team assigned to this disaster!');
  };

  const loadDisasters = () => {
    setLoading(true);
    setTimeout(() => {
      const data = getStorageItem('disasters') || [];
      setDisasters(data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      setLoading(false);
    }, 1000);
  };

  const viewNearbyTeams = (disaster) => {
    setSelectedDisaster(disaster);
    const teams = findNearbyTeams(disaster.location.lat, disaster.location.lng);
    setNearbyTeams(teams);
  };

  const assignTeam = (team) => {
    const disasters = getStorageItem('disasters') || [];
    const updated = disasters.map(d => 
      d.id === selectedDisaster.id 
        ? { ...d, status: 'assigned', assignedTeam: team, assignedAt: new Date().toISOString() }
        : d
    );
    setStorageItem('disasters', updated);
    
    const assignments = getStorageItem('assignments') || [];
    assignments.push({
      id: Date.now().toString(),
      disasterId: selectedDisaster.id,
      teamId: team.id,
      assignedAt: new Date().toISOString(),
      status: 'assigned'
    });
    setStorageItem('assignments', assignments);

    toast.success(`Team ${team.name} assigned successfully!`);
    setSelectedDisaster(null);
    loadDisasters();
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-green-100 text-green-800 border-green-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      critical: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[severity] || colors.medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      reported: 'bg-blue-100 text-blue-800 border-blue-200',
      assigned: 'bg-purple-100 text-purple-800 border-purple-200',
      in_progress: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      resolved: 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[status] || colors.reported;
  };

  const filteredDisasters = disasters.filter(disaster => {
    if (filter === 'all') return true;
    return disaster.status === filter;
  });

  const stats = {
    total: disasters.length,
    pending: disasters.filter(d => d.status === 'reported').length,
    assigned: disasters.filter(d => d.status === 'assigned').length,
    resolved: disasters.filter(d => d.status === 'resolved').length
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Monitor and manage disaster response operations</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { label: 'Total Reports', value: stats.total, color: 'blue', icon: '📊' },
            { label: 'Pending', value: stats.pending, color: 'yellow', icon: '⏳' },
            { label: 'Assigned', value: stats.assigned, color: 'purple', icon: '👥' },
            { label: 'Resolved', value: stats.resolved, color: 'green', icon: '✅' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-effect rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-semibold mb-2">{stat.label}</h3>
                  <p className={`text-3xl font-bold text-${stat.color}-600`}>
                    <AnimatedCounter end={stat.value} />
                  </p>
                </div>
                <div className="text-4xl opacity-20">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Admin Team Alerts - No Team Available */}
        {noTeamAlerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="bg-orange-500 bg-opacity-15 border-2 border-orange-400 rounded-xl shadow-xl overflow-hidden">
              <div
                className="flex items-center justify-between p-5 cursor-pointer bg-orange-500 bg-opacity-20"
                onClick={() => setShowAlerts(!showAlerts)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl animate-pulse">🔔</span>
                  <div>
                    <h2 className="text-xl font-bold text-white">Admin Team Alerts — No Local Team Available</h2>
                    <p className="text-orange-200 text-sm">{noTeamAlerts.length} report(s) need your personal team's attention</p>
                  </div>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {noTeamAlerts.length}
                  </span>
                </div>
                <span className="text-white text-xl">{showAlerts ? '▲' : '▼'}</span>
              </div>

              {showAlerts && (
                <div className="p-5 space-y-4">
                  {/* Admin Team Info */}
                  <div className="bg-white bg-opacity-10 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-white border-opacity-20">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">👨‍💼</span>
                      <div>
                        <p className="text-white font-bold">Your Personal Admin Team</p>
                        <p className="text-orange-200 text-sm">Ready to deploy when no local team is available</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a href={`tel:${ADMIN_TEAM.phone}`} className="flex items-center gap-1 bg-white text-orange-600 font-bold px-4 py-2 rounded-lg text-sm hover:bg-orange-50 transition">
                        <FiPhone /> {ADMIN_TEAM.phone}
                      </a>
                      <a href={`mailto:${ADMIN_TEAM.email}`} className="flex items-center gap-1 bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg text-sm hover:bg-yellow-300 transition">
                        <FiMail /> Email
                      </a>
                    </div>
                  </div>

                  {/* Alert Cards */}
                  {noTeamAlerts.map((alert, i) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white bg-opacity-5 border border-orange-300 border-opacity-40 rounded-xl p-5"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">
                            {alert.type === 'flood' ? '🌊' : alert.type === 'fire' ? '🔥' : alert.type === 'earthquake' ? '🌍' : '⚠️'}
                          </span>
                          <div>
                            <h3 className="font-bold text-white capitalize">{alert.type} — No Team Found Nearby</h3>
                            <p className="text-xs text-orange-200">{new Date(alert.timestamp).toLocaleString()}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          alert.severity === 'critical' ? 'bg-red-500 text-white' :
                          alert.severity === 'high' ? 'bg-orange-500 text-white' :
                          'bg-yellow-400 text-gray-900'
                        }`}>{alert.severity}</span>
                      </div>

                      <p className="text-sm text-blue-100 mb-1">📍 {alert.address}</p>
                      {alert.description && <p className="text-sm text-blue-200 italic mb-3">"{alert.description}"</p>}

                      <div className="bg-white bg-opacity-10 rounded-lg p-3 mb-4 text-sm">
                        <p className="text-white font-semibold mb-1">Reporter:</p>
                        <p className="text-blue-200">{alert.reportedByName}</p>
                        <div className="flex gap-4 mt-1">
                          {alert.reportedByPhone && (
                            <a href={`tel:${alert.reportedByPhone}`} className="text-blue-300 hover:underline flex items-center gap-1">
                              <FiPhone className="text-xs" /> {alert.reportedByPhone}
                            </a>
                          )}
                          {alert.reportedByEmail && (
                            <a href={`mailto:${alert.reportedByEmail}`} className="text-blue-300 hover:underline flex items-center gap-1">
                              <FiMail className="text-xs" /> {alert.reportedByEmail}
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => assignAdminTeam(alert)}
                          className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 shadow flex items-center justify-center gap-2"
                        >
                          <FiUsers /> Assign Admin Team
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => markAlertHandled(alert.id)}
                          className="bg-gray-500 bg-opacity-50 text-white py-2 px-4 rounded-lg font-semibold hover:bg-opacity-70 transition"
                        >
                          Dismiss
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Charts Dashboard */}
        <StatsDashboard disasters={disasters} />

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { key: 'all', label: 'All Reports', count: disasters.length },
              { key: 'reported', label: 'Pending', count: stats.pending },
              { key: 'assigned', label: 'Assigned', count: stats.assigned },
              { key: 'resolved', label: 'Resolved', count: stats.resolved }
            ].map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filter === tab.key
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label} ({tab.count})
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Disaster Reports */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-effect rounded-xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <FiEye className="mr-2" />
            Disaster Reports ({filteredDisasters.length})
          </h2>

          {filteredDisasters.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-xl text-gray-600">No disasters found for the selected filter</p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredDisasters.map((disaster, index) => (
                  <motion.div
                    key={disaster.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all glass-effect"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 capitalize flex items-center">
                          <span className="text-2xl mr-2">
                            {disaster.type === 'earthquake' ? '🌍' : 
                             disaster.type === 'flood' ? '🌊' : 
                             disaster.type === 'fire' ? '🔥' : '⚠️'}
                          </span>
                          {disaster.type}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center mt-1">
                          <FiClock className="mr-1" />
                          {new Date(disaster.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getSeverityColor(disaster.severity)}`}>
                          {disaster.severity}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(disaster.status)}`}>
                          {disaster.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-start">
                          <FiMapPin className="text-gray-500 mt-1 mr-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-gray-600">Location</p>
                            <p className="font-semibold text-gray-800">{disaster.address}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-gray-600">Reported By</p>
                          <p className="font-semibold text-gray-800">{disaster.reportedByName}</p>
                          <div className="flex items-center text-sm text-gray-600 mt-1">
                            <FiPhone className="mr-1" />
                            {disaster.reportedByPhone}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <FiMail className="mr-1" />
                            {disaster.reportedByEmail}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <p className="text-gray-700">{disaster.description}</p>
                    </div>

                    {disaster.affectedPeople && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
                        <p className="text-sm text-orange-800">
                          <strong>👥 Affected People:</strong> {disaster.affectedPeople}
                        </p>
                      </div>
                    )}

                    {disaster.assignedTeam && (
                      <motion.div
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="glass-effect border border-green-200 rounded-lg p-4 mb-4"
                      >
                        <p className="text-sm font-semibold text-green-800 mb-2 flex items-center">
                          <FiUsers className="mr-1" />
                          ✓ Assigned Team:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          <p className="text-gray-800"><strong>{disaster.assignedTeam.name}</strong></p>
                          <p className="text-sm text-gray-600 flex items-center">
                            <FiPhone className="mr-1" />
                            {disaster.assignedTeam.phone}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {disaster.status === 'reported' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => viewNearbyTeams(disaster)}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-blue-700 font-semibold shadow-lg flex items-center"
                      >
                        <FiUsers className="mr-2" />
                        Assign Team
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Team Assignment Modal */}
        <AnimatePresence>
          {selectedDisaster && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass-effect rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                <div className="p-6 border-b">
                  <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                      <FiUsers className="mr-2" />
                      Assign Rescue Team
                    </h2>
                    <button
                      onClick={() => setSelectedDisaster(null)}
                      className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <FiMapPin className="mr-2" />
                      Disaster Details:
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <strong>Type:</strong> <span className="capitalize">{selectedDisaster.type}</span>
                      </div>
                      <div>
                        <strong>Severity:</strong> <span className="capitalize">{selectedDisaster.severity}</span>
                      </div>
                      <div>
                        <strong>Location:</strong> {selectedDisaster.address}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-4">Nearby Teams (sorted by distance)</h3>

                  <div className="space-y-4">
                    {nearbyTeams.map((team, index) => (
                      <motion.div
                        key={team.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all glass-effect"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                              #{index + 1}
                            </span>
                            <div>
                              <h4 className="text-lg font-bold text-gray-800">{team.name}</h4>
                              <p className="text-sm text-gray-600">{team.teamLead}</p>
                            </div>
                            {index === 0 && (
                              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                                Nearest
                              </span>
                            )}
                          </div>
                          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {team.distance} km
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div>
                            <p className="text-sm text-gray-600">Phone</p>
                            <p className="font-semibold text-gray-800 flex items-center">
                              <FiPhone className="mr-1" />
                              {team.phone}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Specialization</p>
                            <p className="font-semibold text-gray-800 capitalize">{team.specialization}</p>
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <p className="text-sm text-gray-600 mb-1">Resources:</p>
                          <div className="flex flex-wrap gap-1">
                            {team.resources.map((resource, i) => (
                              <span key={i} className="bg-white px-2 py-1 rounded text-xs text-gray-700 border">
                                {resource}
                              </span>
                            ))}
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => assignTeam(team)}
                          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-lg hover:from-green-600 hover:to-green-700 font-semibold shadow-lg"
                        >
                          Assign This Team
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminDashboard;
