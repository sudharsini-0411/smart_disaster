const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['fire', 'medical', 'rescue', 'police', 'emergency'], required: true },
  specialization: { type: String, required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, enum: ['available', 'assigned', 'busy'], default: 'available' },
  teamLead: { type: String, required: true },
  resources: [String],
  distance: Number
}, { timestamps: true });

teamSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Team', teamSchema);
