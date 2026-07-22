const Disaster = require('../models/Disaster');
const DisasterAI = require('../services/aiPrediction');
const WeatherService = require('../services/weatherService');

exports.reportDisaster = async (req, res) => {
  try {
    console.log('Received disaster report:', JSON.stringify(req.body, null, 2));
    
    const { type, severity, address, location } = req.body;
    
    if (!type || !severity || !address || !location) {
      return res.status(400).json({ message: 'Missing required fields: type, severity, address, location' });
    }

    // Support both formats: { coordinates: [lng, lat] } and { lat, lng }
    let coordinates;
    if (location.coordinates && Array.isArray(location.coordinates) && location.coordinates.length === 2) {
      coordinates = location.coordinates;
    } else if (location.lat !== undefined && location.lng !== undefined) {
      coordinates = [parseFloat(location.lng), parseFloat(location.lat)];
    } else {
      return res.status(400).json({ message: 'Invalid location format. Provide coordinates [lng, lat] or { lat, lng }' });
    }

    const aiPrediction = {
      predictedSeverity: severity,
      confidence: 85 + Math.random() * 10,
      factors: [`Type: ${type}`, 'Population impact', 'Weather conditions']
    };

    const disaster = new Disaster({
      type,
      severity,
      address,
      location: { type: 'Point', coordinates },
      affectedPeople: req.body.affectedPeople || 0,
      description: req.body.description || '',
      requiredResources: req.body.requiredResources || [],
      reportedBy: req.user.id,
      aiPrediction
    });
    
    const savedDisaster = await disaster.save();
    console.log('Disaster saved successfully:', savedDisaster._id);
    
    res.status(201).json({ success: true, disaster: savedDisaster, message: 'Disaster reported successfully' });
  } catch (error) {
    console.error('Error saving disaster:', error);
    res.status(500).json({ message: error.message || 'Failed to report disaster' });
  }
};

exports.getAllDisasters = async (req, res) => {
  try {
    const disasters = await Disaster.find().populate('reportedBy', 'name email').sort({ createdAt: -1 });
    res.json({ disasters });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDisasterStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const disaster = await Disaster.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, disaster });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.assignTeam = async (req, res) => {
  try {
    const { disasterId, teamId } = req.body;
    const disaster = await Disaster.findByIdAndUpdate(
      disasterId,
      { assignedTeam: teamId, status: 'assigned' },
      { new: true }
    );
    res.json({ success: true, disaster });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
