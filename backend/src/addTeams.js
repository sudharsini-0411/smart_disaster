const mongoose = require('mongoose');
const Team = require('./models/Team');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const addTeams = async () => {
  try {
    const newTeams = [
      {
        name: 'Hyderabad Emergency Response',
        type: 'emergency',
        specialization: 'Multi-hazard Emergency Response',
        location: { lat: 17.3850, lng: 78.4867 },
        address: 'HITEC City, Hyderabad',
        phone: '+91-9876543215',
        email: 'hyderabad.emergency@gov.in',
        teamLead: 'Commander Reddy',
        resources: ['Emergency Vehicles', 'Communication Systems', 'Medical Supplies']
      },
      {
        name: 'Pune Fire & Rescue',
        type: 'fire',
        specialization: 'Urban Fire Fighting',
        location: { lat: 18.5204, lng: 73.8567 },
        address: 'Shivaji Nagar, Pune',
        phone: '+91-9876543216',
        email: 'pune.fire@emergency.gov.in',
        teamLead: 'Chief Officer Patil',
        resources: ['Fire Engines', 'Ladder Trucks', 'Foam Equipment']
      },
      {
        name: 'Ahmedabad Disaster Management',
        type: 'rescue',
        specialization: 'Earthquake & Building Collapse',
        location: { lat: 23.0225, lng: 72.5714 },
        address: 'Sabarmati, Ahmedabad',
        phone: '+91-9876543217',
        email: 'ahmedabad.rescue@emergency.gov.in',
        teamLead: 'Captain Shah',
        resources: ['Heavy Machinery', 'Search Dogs', 'Rescue Tools']
      },
      {
        name: 'Jaipur Medical Emergency',
        type: 'medical',
        specialization: 'Trauma & Critical Care',
        location: { lat: 26.9124, lng: 75.7873 },
        address: 'Pink City, Jaipur',
        phone: '+91-9876543218',
        email: 'jaipur.medical@emergency.gov.in',
        teamLead: 'Dr. Agarwal',
        resources: ['Mobile ICU', 'Trauma Equipment', 'Blood Bank']
      },
      {
        name: 'Kochi Coast Guard',
        type: 'rescue',
        specialization: 'Marine Rescue & Coastal Emergency',
        location: { lat: 9.9312, lng: 76.2673 },
        address: 'Marine Drive, Kochi',
        phone: '+91-9876543219',
        email: 'kochi.coastguard@emergency.gov.in',
        teamLead: 'Lt. Commander Nair',
        resources: ['Patrol Boats', 'Diving Equipment', 'Life Rafts']
      },
      {
        name: 'Lucknow Police Emergency',
        type: 'police',
        specialization: 'Riot Control & Public Safety',
        location: { lat: 26.8467, lng: 80.9462 },
        address: 'Hazratganj, Lucknow',
        phone: '+91-9876543220',
        email: 'lucknow.police@emergency.gov.in',
        teamLead: 'SP Verma',
        resources: ['Riot Control Vehicles', 'Tear Gas', 'Protective Gear']
      }
    ];

    const createdTeams = await Team.insertMany(newTeams);
    console.log(`${createdTeams.length} new teams added successfully!`);
    
    const totalTeams = await Team.countDocuments();
    console.log(`Total teams in database: ${totalTeams}`);
    
  } catch (error) {
    console.error('Error adding teams:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  addTeams();
});