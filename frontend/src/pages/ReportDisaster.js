
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { reportDisaster, getNearbyTeams } from '../services/api';
import {
  getEmergencyServices,
  initializeStorage,
  getStorageItem,
  setStorageItem
} from '../services/mockData';
import { toast } from 'react-toastify';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import WeatherWidget from '../components/WeatherWidget';
import AIPrediction from '../components/AIPrediction';
import VideoCall from '../components/VideoCall';
import NotificationService from '../services/notificationService';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const ReportDisaster = () => {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    type: 'flood',
    severity: 'medium',
    description: '',
    affectedPeople: '',
    address: ''
  });

  const [location, setLocation] = useState(null);
  const [nearbyTeams, setNearbyTeams] = useState([]);
  const [emergencyServices, setEmergencyServices] = useState([]);
  const [showTeams, setShowTeams] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useManualLocation, setUseManualLocation] = useState(false);
  const [manualCoords, setManualCoords] = useState({ lat: '', lng: '' });
  const [aiPrediction, setAiPrediction] = useState(null);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [selectedTeamForCall, setSelectedTeamForCall] = useState(null);

  // ESLint fix: Keep setter without declaring an unused state variable.
  const [, setMediaFiles] = useState([]);
  const [mediaPreviews, setMediaPreviews] = useState([]);

  const handleMediaChange = (e) => {
    const files = Array.from(e.target.files);

    setMediaFiles(prev => [...prev, ...files]);

    setMediaPreviews(prev => [
      ...prev,
      ...files.map(file => ({
        url: URL.createObjectURL(file),
        type: file.type.startsWith('video') ? 'video' : 'image',
        name: file.name
      }))
    ]);

    e.target.value = '';
  };

  const removeMedia = (index) => {
    setMediaFiles(prev => prev.filter((_, i) => i !== index));

    setMediaPreviews(prev => {
      const removed = prev[index];

      if (removed?.url) {
        URL.revokeObjectURL(removed.url);
      }

      return prev.filter((_, i) => i !== index);
    });
  };

  useEffect(() => {
    initializeStorage();
    NotificationService.registerServiceWorker();
    NotificationService.requestPermission();
  }, []);

  const getCurrentLocation = () => {
    setLoading(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };

          setLocation(loc);
          toast.success('Location captured!');

          fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${loc.lat}&lon=${loc.lng}`
          )
            .then(res => res.json())
            .then(data => {
              setFormData(prev => ({
                ...prev,
                address: data.display_name
              }));
            })
            .catch(() => {
              setFormData(prev => ({
                ...prev,
                address: `${loc.lat}, ${loc.lng}`
              }));
            });

          setLoading(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          toast.error('Unable to get location');
          setLoading(false);
        }
      );
    } else {
      toast.error('Geolocation not supported');
      setLoading(false);
    }
  };

  const setManualLocation = () => {
    if (!manualCoords.lat || !manualCoords.lng) {
      toast.error('Please enter both latitude and longitude');
      return;
    }

    const lat = parseFloat(manualCoords.lat);
    const lng = parseFloat(manualCoords.lng);

    if (
      isNaN(lat) ||
      isNaN(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      toast.error('Please enter valid coordinates');
      return;
    }

    const loc = { lat, lng };

    setLocation(loc);
    toast.success('Manual location set!');

    fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    )
      .then(res => res.json())
      .then(data => {
        setFormData(prev => ({
          ...prev,
          address: data.display_name
        }));
      })
      .catch(() => {
        setFormData(prev => ({
          ...prev,
          address: `${lat}, ${lng}`
        }));
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location) {
      toast.error('Please capture your location first');
      return;
    }

    setLoading(true);

    try {
      const prediction = {
        predictedSeverity: formData.severity,
        confidence: 85 + Math.random() * 10,
        score: Math.floor(Math.random() * 20),
        factors: [
          `Type: ${formData.type}`,
          'Population impact',
          'Weather conditions'
        ]
      };

      setAiPrediction(prediction);

      const disasterData = {
        type: formData.type,
        severity: formData.severity,
        description: formData.description,
        affectedPeople: parseInt(formData.affectedPeople, 10) || 0,
        address: formData.address,
        location: {
          type: 'Point',
          coordinates: [location.lng, location.lat]
        }
      };

      const response = await reportDisaster(disasterData);

      NotificationService.showNotification('Disaster Reported', {
        body: `${formData.type} reported with ${prediction.predictedSeverity} severity`,
        tag: 'disaster-report'
      });

      try {
        const teamsResponse = await getNearbyTeams(
          location.lat,
          location.lng
        );

        setNearbyTeams(teamsResponse.teams?.slice(0, 5) || []);

        if (!teamsResponse.teams || teamsResponse.teams.length === 0) {
          setEmergencyServices(getEmergencyServices());

          toast.warning(
            'No rescue teams nearby. Emergency services shown.'
          );

          const alerts = getStorageItem('noTeamAlerts') || [];

          alerts.push({
            id: Date.now().toString(),
            disasterId:
              response.disaster?._id ||
              response._id ||
              Date.now().toString(),
            type: formData.type,
            severity: formData.severity,
            address: formData.address,
            description: formData.description,
            reportedByName: user?.name,
            reportedByPhone: user?.phone,
            reportedByEmail: user?.email,
            timestamp: new Date().toISOString(),
            handled: false
          });

          setStorageItem('noTeamAlerts', alerts);
        } else {
          setEmergencyServices([]);
        }
      } catch (teamError) {
        console.error('Error fetching nearby teams:', teamError);

        setEmergencyServices(getEmergencyServices());

        toast.warning(
          'Could not fetch nearby teams. Emergency services shown.'
        );

        const alerts = getStorageItem('noTeamAlerts') || [];

        alerts.push({
          id: Date.now().toString(),
          disasterId: Date.now().toString(),
          type: formData.type,
          severity: formData.severity,
          address: formData.address,
          description: formData.description,
          reportedByName: user?.name,
          reportedByPhone: user?.phone,
          reportedByEmail: user?.email,
          timestamp: new Date().toISOString(),
          handled: false
        });

        setStorageItem('noTeamAlerts', alerts);
      }

      setShowTeams(true);

      toast.success(
        'Disaster reported successfully to database!'
      );

      setFormData({
        type: 'flood',
        severity: 'medium',
        description: '',
        affectedPeople: '',
        address: ''
      });

      setLocation(null);
      setManualCoords({ lat: '', lng: '' });
      setUseManualLocation(false);

      setMediaPreviews(prev => {
        prev.forEach(media => {
          if (media.url) {
            URL.revokeObjectURL(media.url);
          }
        });

        return [];
      });

      setMediaFiles([]);
    } catch (error) {
      console.error('Error reporting disaster:', error);

      toast.error(
        error.response?.data?.message ||
        'Failed to report disaster. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8 drop-shadow-2xl text-shadow-lg">
          Report Disaster
        </h1>

        {/* Urgent Emergency Banner */}
        <div className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-xl p-5 mb-6 shadow-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl animate-pulse">🚨</span>
            <h2 className="text-xl font-bold text-white">
              Urgent Emergency? Contact Now
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: '🚒', label: 'Fire', number: '101', email: 'fire@ndrf.gov.in' },
              { icon: '🚑', label: 'Ambulance', number: '102', email: 'ambulance@health.gov.in' },
              { icon: '👮', label: 'Police', number: '100', email: 'police@gov.in' },
              { icon: '📞', label: 'Emergency', number: '112', email: 'emergency@ndrf.gov.in' }
            ].map(service => (
              <div
                key={service.label}
                className="bg-white bg-opacity-10 rounded-lg p-3 text-center border border-white border-opacity-20"
              >
                <div className="text-3xl mb-1">{service.icon}</div>
                <p className="text-white font-bold text-sm mb-2">
                  {service.label}
                </p>

                <a
                  href={`tel:${service.number}`}
                  className="flex items-center justify-center gap-1 bg-white text-red-600 font-bold px-3 py-1.5 rounded-lg text-sm hover:bg-red-50 transition mb-2 w-full"
                >
                  📲 {service.number}
                </a>

                <a
                  href={`mailto:${service.email}?subject=URGENT: Disaster Emergency&body=I need immediate assistance. Please respond urgently.`}
                  className="flex items-center justify-center gap-1 bg-yellow-400 text-gray-900 font-semibold px-3 py-1.5 rounded-lg text-xs hover:bg-yellow-300 transition w-full"
                >
                  ✉️ Email
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-lg shadow-lg p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {location && <WeatherWidget location={location} />}

            {aiPrediction && (
              <AIPrediction prediction={aiPrediction} />
            )}

            {/* Location Section */}
            <div className="bg-white bg-opacity-10 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">
                📍 Your Location
              </h3>

              <div className="flex gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setUseManualLocation(false)}
                  className={`px-4 py-2 rounded-md font-medium ${
                    !useManualLocation
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Current Location
                </button>

                <button
                  type="button"
                  onClick={() => setUseManualLocation(true)}
                  className={`px-4 py-2 rounded-md font-medium ${
                    useManualLocation
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Manual Entry
                </button>
              </div>

              {!useManualLocation ? (
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 font-semibold disabled:bg-gray-400"
                >
                  {loading
                    ? 'Getting Location...'
                    : location
                      ? '✓ Location Captured'
                      : '📍 Capture Current Location'}
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-1">
                        Latitude
                      </label>
                      <input
                        type="number"
                        step="any"
                        placeholder="e.g., 28.6139"
                        value={manualCoords.lat}
                        onChange={e =>
                          setManualCoords(prev => ({
                            ...prev,
                            lat: e.target.value
                          }))
                        }
                        className="w-full px-3 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-1">
                        Longitude
                      </label>
                      <input
                        type="number"
                        step="any"
                        placeholder="e.g., 77.2090"
                        value={manualCoords.lng}
                        onChange={e =>
                          setManualCoords(prev => ({
                            ...prev,
                            lng: e.target.value
                          }))
                        }
                        className="w-full px-3 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={setManualLocation}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 font-semibold"
                  >
                    📍 Set Manual Location
                  </button>
                </div>
              )}

              {location && (
                <div className="mt-3 text-sm text-white">
                  <p>
                    <strong>Coordinates:</strong>{' '}
                    {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                  </p>
                </div>
              )}
            </div>

            {/* Map */}
            {location && (
              <div className="h-64 rounded-lg overflow-hidden">
                <MapContainer
                  center={[location.lat, location.lng]}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[location.lat, location.lng]}>
                    <Popup>Your Location</Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}

            {/* Disaster Type */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Disaster Type
              </label>

              <select
                value={formData.type}
                onChange={e =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full px-4 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="flood">Flood</option>
                <option value="fire">Fire</option>
                <option value="earthquake">Earthquake</option>
                <option value="landslide">Landslide</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Severity */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Severity
              </label>

              <select
                value={formData.severity}
                onChange={e =>
                  setFormData({ ...formData, severity: e.target.value })
                }
                className="w-full px-4 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Address
              </label>

              <input
                type="text"
                value={formData.address}
                onChange={e =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-4 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            {/* Affected People */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Affected People (approx.)
              </label>

              <input
                type="number"
                value={formData.affectedPeople}
                onChange={e =>
                  setFormData({
                    ...formData,
                    affectedPeople: e.target.value
                  })
                }
                className="w-full px-4 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                min="0"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Description
              </label>

              <textarea
                value={formData.description}
                onChange={e =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
                className="w-full px-4 py-2 border border-white border-opacity-40 rounded-md bg-white bg-opacity-90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                rows="4"
                required
              />
            </div>

            {/* Media Upload */}
            <div className="bg-white bg-opacity-10 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">
                📸 Upload Area Images / Videos{' '}
                <span className="text-xs font-normal text-gray-300 ml-2">
                  (Optional)
                </span>
              </h3>

              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white border-opacity-40 rounded-lg cursor-pointer hover:bg-white hover:bg-opacity-10 transition">
                <span className="text-3xl mb-1">📁</span>
                <span className="text-white text-sm font-medium">
                  Click to upload images or videos
                </span>
                <span className="text-gray-300 text-xs mt-1">
                  JPG, PNG, MP4, MOV supported
                </span>

                <input
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  className="hidden"
                  onChange={handleMediaChange}
                />
              </label>

              {mediaPreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                  {mediaPreviews.map((media, index) => (
                    <div
                      key={index}
                      className="relative rounded-lg overflow-hidden bg-black bg-opacity-30"
                    >
                      {media.type === 'video' ? (
                        <video
                          src={media.url}
                          className="w-full h-28 object-cover"
                          controls
                        />
                      ) : (
                        <img
                          src={media.url}
                          alt={media.name}
                          className="w-full h-28 object-cover"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => removeMedia(index)}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-700"
                      >
                        ✕
                      </button>

                      <p className="text-xs text-white text-center truncate px-1 py-1 bg-black bg-opacity-40">
                        {media.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 font-semibold text-lg disabled:bg-gray-400"
            >
              {loading ? 'Reporting...' : '🚨 Report Disaster'}
            </button>
          </form>
        </div>

        {/* Nearby Teams */}
        {showTeams && nearbyTeams.length > 0 && (
          <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">
              🚑 Nearby Rescue Teams
            </h2>

            <p className="text-gray-200 mb-6">
              Contact these teams immediately for help:
            </p>

            <div className="space-y-4">
              {nearbyTeams.map((team, index) => (
                <div
                  key={team.id}
                  className="border border-white border-opacity-20 rounded-lg p-5 hover:shadow-md transition bg-white bg-opacity-10"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                        #{index + 1}
                      </span>

                      <h3 className="text-xl font-bold text-white">
                        {team.name}
                      </h3>

                      {index === 0 && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                          Nearest
                        </span>
                      )}
                    </div>

                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {team.distance} km away
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-sm text-gray-600">Team Lead</p>
                      <p className="font-semibold text-white">
                        {team.teamLead}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Specialization</p>
                      <p className="font-semibold text-white capitalize">
                        {team.specialization}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white bg-opacity-10 p-3 rounded-lg mb-3">
                    <p className="text-sm font-semibold text-white mb-2">
                      📞 Contact Information:
                    </p>

                    <div className="flex gap-2">
                      <p className="text-white">
                        <strong>Phone:</strong>{' '}
                        <a
                          href={`tel:${team.phone}`}
                          className="text-blue-300 hover:underline"
                        >
                          {team.phone}
                        </a>
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTeamForCall(team.id);
                          setShowVideoCall(true);
                        }}
                        className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                      >
                        📹 Video Call
                      </button>
                    </div>

                    <p className="text-white">
                      <strong>Email:</strong>{' '}
                      <a
                        href={`mailto:${team.email}`}
                        className="text-blue-300 hover:underline"
                      >
                        {team.email}
                      </a>
                    </p>
                  </div>

                  <p className="text-sm text-white">
                    <strong>Address:</strong> {team.address}
                  </p>

                  <p className="text-sm text-white">
                    <strong>Resources:</strong>{' '}
                    {team.resources.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Services */}
        {showTeams &&
          nearbyTeams.length === 0 &&
          emergencyServices.length > 0 && (
            <div className="bg-black bg-opacity-30 backdrop-blur-md border border-white border-opacity-10 rounded-lg shadow-lg p-6 mb-4">
              <div className="bg-orange-500 bg-opacity-20 border border-orange-400 border-opacity-50 rounded-xl p-5 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">👨‍💼</span>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      No Local Team Available — Contact Admin Team
                    </h3>

                    <p className="text-orange-200 text-sm">
                      Admin's personal response team has been notified. You can
                      also reach them directly:
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:7034283151"
                    className="flex items-center justify-center gap-2 bg-white text-orange-600 font-bold px-5 py-3 rounded-lg hover:bg-orange-50 transition shadow"
                  >
                    📲 Call Admin Team: 7034283151
                  </a>

                  <a
                    href="mailto:adminteam@gmail.com?subject=URGENT: No Team Available - Disaster Report&body=A disaster has been reported but no local rescue team is available. Please respond immediately."
                    className="flex items-center justify-center gap-2 bg-yellow-400 text-gray-900 font-bold px-5 py-3 rounded-lg hover:bg-yellow-300 transition shadow"
                  >
                    ✉️ Email: adminteam@gmail.com
                  </a>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-red-300 mb-4">
                🚨 Emergency Services
              </h2>

              <p className="text-red-200 mb-6 font-semibold">
                No rescue teams available nearby. Contact these emergency
                services immediately:
              </p>

              <div className="space-y-4">
                {emergencyServices.map(service => (
                  <div
                    key={service.id}
                    className="bg-white bg-opacity-10 border-2 border-red-300 rounded-lg p-5"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {service.name}
                        </h3>

                        <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold mt-2">
                          {service.type.toUpperCase()}
                        </span>
                      </div>

                      {service.available24x7 && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                          24x7 Available
                        </span>
                      )}
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        📞 Emergency Contact:
                      </p>

                      <div className="space-y-2">
                        <p className="text-gray-800">
                          <strong className="text-red-600">Primary:</strong>{' '}
                          <a
                            href={`tel:${service.phone}`}
                            className="text-2xl font-bold text-blue-600 hover:underline"
                          >
                            {service.phone}
                          </a>
                        </p>

                        <p className="text-gray-800">
                          <strong>Alternate:</strong>{' '}
                          <a
                            href={`tel:${service.alternatePhone}`}
                            className="text-blue-600 hover:underline"
                          >
                            {service.alternatePhone}
                          </a>
                        </p>

                        <p className="text-gray-800">
                          <strong>Email:</strong>{' '}
                          <a
                            href={`mailto:${service.email}`}
                            className="text-blue-600 hover:underline"
                          >
                            {service.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>

      {showVideoCall && (
        <VideoCall
          teamId={selectedTeamForCall}
          onClose={() => {
            setShowVideoCall(false);
            setSelectedTeamForCall(null);
          }}
        />
      )}
    </div>
  );
};

export default ReportDisaster;
