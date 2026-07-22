const mongoose = require('mongoose');

const disasterSchema = new mongoose.Schema({
  type: {
    type: String,
    
    enum: ['earthquake', 'flood', 'fire', 'landslide', 'other'],
    required: [true, 'Disaster type is required']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Location coordinates are required']
    }
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    required: [true, 'Severity is required']
  },
  affectedPeople: {
    type: Number,
    default: 0,
    min: [0, 'Affected people cannot be negative']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  requiredResources: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['reported', 'assigned', 'in_progress', 'resolved'],
    default: 'reported'
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTeam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ResourceTeam'
  }
}, {
  timestamps: true
});

// Index for geospatial queries
disasterSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Disaster', disasterSchema);