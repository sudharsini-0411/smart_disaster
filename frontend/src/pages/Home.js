import React, { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import { getAllDisasters } from '../services/api';
import socketService from '../services/socket';
import { toast } from 'react-toastify';
import FeatureTest from '../components/FeatureTest';

const Home = () => {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ status: '', severity: '' });

  useEffect(() => {
    fetchDisasters();
    
    socketService.connect();
    socketService.on('new-disaster', (data) => {
      toast.info('New disaster reported!');
      fetchDisasters();
    });

    socketService.on('disaster-updated', () => {
      fetchDisasters();
    });

    return () => {
      socketService.off('new-disaster');
      socketService.off('disaster-updated');
    };
  }, []);

  const fetchDisasters = async () => {
    try {
      const data = await getAllDisasters(filter);
      setDisasters(data.disasters);
    } catch (error) {
      toast.error('Failed to fetch disasters');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisasters();
  }, [filter]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-4 md:py-8">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4 md:mb-6">Disaster Response Dashboard</h1>
        
        {/* Feature Test */}
        <FeatureTest />
        
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-4 md:mb-6">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-4">
            <select
              className="w-full sm:w-auto px-3 md:px-4 py-2 border border-gray-300 rounded-md text-sm md:text-base"
              value={filter.severity}
              onChange={(e) => setFilter({ ...filter, severity: e.target.value })}
            >
              <option value="">All Severities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>

            <select
              className="w-full sm:w-auto px-3 md:px-4 py-2 border border-gray-300 rounded-md text-sm md:text-base"
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            >
              <option value="">All Status</option>
              <option value="reported">Reported</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="bg-red-100 p-3 md:p-4 rounded-lg">
              <h3 className="text-sm md:text-lg font-semibold text-red-800">Critical</h3>
              <p className="text-2xl md:text-3xl font-bold text-red-600">
                {disasters.filter(d => d.severity === 'critical').length}
              </p>
            </div>
            <div className="bg-orange-100 p-3 md:p-4 rounded-lg">
              <h3 className="text-sm md:text-lg font-semibold text-orange-800">High</h3>
              <p className="text-2xl md:text-3xl font-bold text-orange-600">
                {disasters.filter(d => d.severity === 'high').length}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 md:p-4 rounded-lg">
              <h3 className="text-sm md:text-lg font-semibold text-yellow-800">Medium</h3>
              <p className="text-2xl md:text-3xl font-bold text-yellow-600">
                {disasters.filter(d => d.severity === 'medium').length}
              </p>
            </div>
            <div className="bg-green-100 p-3 md:p-4 rounded-lg">
              <h3 className="text-sm md:text-lg font-semibold text-green-800">Low</h3>
              <p className="text-2xl md:text-3xl font-bold text-green-600">
                {disasters.filter(d => d.severity === 'low').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6" style={{ height: '400px', minHeight: '300px' }}>
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-lg md:text-xl text-gray-600">Loading map...</p>
            </div>
          ) : (
            <MapView disasters={disasters} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
