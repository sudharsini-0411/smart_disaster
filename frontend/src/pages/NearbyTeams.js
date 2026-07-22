import React, { useState } from 'react';
import { getNearbyTeams } from '../services/api';
import { toast } from 'react-toastify';

const NearbyTeams = () => {
  const [location, setLocation] = useState({ latitude: '', longitude: '' });
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
          toast.success('Location captured!');
        },
        () => toast.error('Unable to get location')
      );
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await getNearbyTeams(location.latitude, location.longitude);
      setTeams(data.teams || []);
      setSearched(true);
      if (!data.teams || data.teams.length === 0) {
        toast.info('No teams found in this area');
      } else {
        toast.success(`Found ${data.teams.length} teams nearby`);
      }
    } catch (error) {
      toast.error('Failed to fetch teams');
      setTeams([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-white mb-3 drop-shadow-2xl text-shadow-lg">
            Find Nearby Rescue Teams
          </h1>
          <p className="text-gray-200 text-lg">Locate emergency response teams in your area</p>
        </div>

        {/* Search Form */}
        <div className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-2xl p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-white mb-2">Latitude</label>
                <input
                  type="number"
                  step="any"
                  required
                  className="w-full px-4 py-3 border border-white border-opacity-20 rounded-xl bg-white bg-opacity-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                  value={location.latitude}
                  onChange={(e) => setLocation({ ...location, latitude: e.target.value })}
                  placeholder="e.g., 28.6139"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white mb-2">Longitude</label>
                <input
                  type="number"
                  step="any"
                  required
                  className="w-full px-4 py-3 border border-white border-opacity-20 rounded-xl bg-white bg-opacity-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                  value={location.longitude}
                  onChange={(e) => setLocation({ ...location, longitude: e.target.value })}
                  placeholder="e.g., 77.2090"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={getCurrentLocation}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 font-bold text-lg shadow-lg transform hover:scale-105 transition-all"
              >
                Use My Location
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 font-bold text-lg shadow-lg transform hover:scale-105 transition-all disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Find Teams'}
              </button>
            </div>
          </form>
        </div>

        {searched && (
          <div>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-5 mb-6 text-white">
              <h2 className="text-2xl font-bold">
                {teams.length > 0 ? `Found ${teams.length} Rescue Teams Nearby` : 'No Teams Found'}
              </h2>
            </div>

            {teams.length > 0 ? (
              <div className="space-y-5">
                {teams.map((team, index) => (
                  <div key={team._id} className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-2xl p-6 hover:border-blue-400 hover:border-opacity-50 transition-all">

                    {/* Header */}
                    <div className="flex justify-between items-start mb-5">
                      <div className="flex items-center gap-3">
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1.5 rounded-full font-bold">
                          #{index + 1}
                        </span>
                        <h3 className="text-2xl font-bold text-white">{team.name}</h3>
                        {index === 0 && (
                          <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            NEAREST
                          </span>
                        )}
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                        team.status === 'available' ? 'bg-green-500 text-white' :
                        team.status === 'assigned' ? 'bg-yellow-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {team.status?.toUpperCase()}
                      </span>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl border border-blue-400 border-opacity-30">
                        <p className="text-blue-300 text-xs font-semibold uppercase mb-1">Distance</p>
                        <p className="text-2xl font-bold text-white">{team.distance} km</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl border border-purple-400 border-opacity-30">
                        <p className="text-purple-300 text-xs font-semibold uppercase mb-1">Specialization</p>
                        <p className="text-white font-semibold">{team.specialization}</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl border border-green-400 border-opacity-30">
                        <p className="text-green-300 text-xs font-semibold uppercase mb-1">Team Lead</p>
                        <p className="text-white font-semibold">{team.teamLead || 'N/A'}</p>
                      </div>
                    </div>

                    {/* Contact & Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <p className="text-gray-300 text-xs font-semibold uppercase mb-2">Contact</p>
                        <p className="text-white text-sm">{team.phone}</p>
                        <p className="text-gray-300 text-sm">{team.email}</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <p className="text-gray-300 text-xs font-semibold uppercase mb-2">Address</p>
                        <p className="text-white text-sm">{team.address}</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <p className="text-gray-300 text-xs font-semibold uppercase mb-2">Resources</p>
                        <p className="text-white text-sm">{team.resources?.join(', ') || 'Not specified'}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a
                        href={`tel:${team.phone}`}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 font-bold shadow-lg transform hover:scale-105 transition-all text-center"
                      >
                        Call Now
                      </a>
                      <a
                        href={`mailto:${team.email}?subject=Emergency Assistance Required`}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-700 font-bold shadow-lg transform hover:scale-105 transition-all text-center"
                      >
                        Send Message
                      </a>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-black bg-opacity-30 backdrop-blur-md rounded-2xl p-12 text-center border border-white border-opacity-10">
                <p className="text-2xl font-bold text-white mb-2">No rescue teams found in this area</p>
                <p className="text-gray-300">Try searching in a different location</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NearbyTeams;
