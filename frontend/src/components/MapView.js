import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapView = ({ disasters, center = [37.7749, -122.4194], zoom = 10 }) => {
  const getSeverityColor = (severity) => {
    const colors = {
      low: 'green',
      medium: 'yellow',
      high: 'orange',
      critical: 'red'
    };
    return colors[severity] || 'blue';
  };

  return (
    <MapContainer center={center} zoom={zoom} className="h-full w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      
      {disasters && disasters.map((disaster) => (
        <Marker
          key={disaster._id}
          position={[disaster.location.coordinates[1], disaster.location.coordinates[0]]}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-lg capitalize">{disaster.type}</h3>
              <p className="text-sm">Severity: <span className={`font-bold text-${getSeverityColor(disaster.severity)}-600`}>
                {disaster.severity}
              </span></p>
              <p className="text-sm">Affected: {disaster.affectedPeople} people</p>
              <p className="text-sm">Status: {disaster.status}</p>
              <p className="text-xs text-gray-600">{disaster.address}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
