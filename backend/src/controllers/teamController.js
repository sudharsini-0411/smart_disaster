const Team = require('../models/Team');

exports.getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find();
    res.json({ teams });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNearbyTeams = async (req, res) => {
  try {
    const { lat, lng, distance = 500000 } = req.query;
    
    const teams = await Team.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(distance)
        }
      }
    });

    const teamsWithDistance = teams.map(team => {
      const distance = calculateDistance(
        parseFloat(lat),
        parseFloat(lng),
        team.location.coordinates[1],
        team.location.coordinates[0]
      );
      return {
        ...team.toObject(),
        distance: Math.round(distance * 10) / 10
      };
    });

    res.json({ teams: teamsWithDistance, count: teamsWithDistance.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}
