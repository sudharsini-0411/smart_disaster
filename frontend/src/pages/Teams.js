import React, { useState, useEffect } from 'react';
import { getAllTeams } from '../services/api';
import { toast } from 'react-toastify';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const data = await getAllTeams();
      setTeams(data.teams);
    } catch (error) {
      toast.error('Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  const filteredTeams = filter === 'all' 
    ? teams 
    : teams.filter(team => team.status === filter);

  return (
    <div className="min-h-screen bg-gray-100 py-4 md:py-8 px-4">
      <div className="container mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">Rescue Teams Directory</h1>
          <p className="text-sm md:text-base text-gray-600">Contact information for all emergency response teams</p>
          
          {/* Info Banner */}
          <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-2xl">ℹ️</span>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-800 font-medium">
                  Real Emergency Organizations Listed
                </p>
                <p className="text-xs text-blue-700 mt-1">
                  FEMA: 1-800-621-3362 | Red Cross: 1-800-733-2767 | Emergency: 911
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Teams ({teams.length})
            </button>
            <button
              onClick={() => setFilter('available')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'available' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Available ({teams.filter(t => t.status === 'available').length})
            </button>
            <button
              onClick={() => setFilter('assigned')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'assigned' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Assigned ({teams.filter(t => t.status === 'assigned').length})
            </button>
            <button
              onClick={() => setFilter('busy')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'busy' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Busy ({teams.filter(t => t.status === 'busy').length})
            </button>
          </div>
        </div>

        {/* Teams Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading teams...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredTeams.map(team => (
              <div key={team._id} className="bg-white rounded-lg shadow-lg p-4 md:p-6 hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1">{team.name}</h3>
                    <p className="text-sm text-gray-600">📍 {team.city}, {team.state}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                    team.status === 'available' ? 'bg-green-100 text-green-800' :
                    team.status === 'assigned' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {team.status}
                  </span>
                </div>

                {/* Specialization Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium capitalize">
                    🏥 {team.specialization} Specialist
                  </span>
                </div>

                {/* Contact Information */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24">Phone:</span>
                    <a href={`tel:${team.contactNumber}`} className="text-blue-600 hover:underline">
                      {team.contactNumber}
                    </a>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24">Email:</span>
                    <a href={`mailto:${team.email}`} className="text-blue-600 hover:underline break-all">
                      {team.email}
                    </a>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24">Emergency:</span>
                    <a href={`tel:${team.emergencyContact}`} className="text-red-600 hover:underline font-bold">
                      {team.emergencyContact}
                    </a>
                  </div>
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-24">Address:</span>
                    <span className="text-gray-600">{team.address}</span>
                  </div>
                </div>

                {/* Resources */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-700 mb-2">Available Resources:</p>
                  <div className="flex flex-wrap gap-1">
                    {team.resources.map((resource, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs capitalize">
                        {resource}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{team.memberCount}</p>
                    <p className="text-xs text-gray-600">Team Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{team.vehicleCount}</p>
                    <p className="text-xs text-gray-600">Vehicles</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  <a
                    href={`tel:${team.contactNumber}`}
                    className="flex-1 bg-blue-600 text-white py-2 px-3 rounded hover:bg-blue-700 text-center text-sm font-medium"
                  >
                    📞 Call
                  </a>
                  <a
                    href={`mailto:${team.email}`}
                    className="flex-1 bg-green-600 text-white py-2 px-3 rounded hover:bg-green-700 text-center text-sm font-medium"
                  >
                    📧 Email
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredTeams.length === 0 && !loading && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-xl text-gray-600">No teams found with the selected filter</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Teams;
