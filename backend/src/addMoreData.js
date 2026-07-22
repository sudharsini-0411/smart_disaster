const mongoose = require('mongoose');
const Team = require('./models/Team');
const Disaster = require('./models/Disaster');
const User = require('./models/User');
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

const addMoreData = async () => {
  try {
    // Get admin user for disasters
    const adminUser = await User.findOne({ email: 'admin@disaster.com' });
    
    // Add more teams
    const newTeams = [
      {
        name: 'Gurgaon Fire Station',
        type: 'fire',
        specialization: 'High-rise Building Fire Safety',
        location: { lat: 28.4595, lng: 77.0266 },
        address: 'Cyber City, Gurgaon',
        phone: '+91-9876543221',
        email: 'gurgaon.fire@emergency.gov.in',
        teamLead: 'Station Officer Kumar',
        resources: ['Aerial Ladder', 'Foam Tender', 'Rescue Van']
      },
      {
        name: 'Noida Flood Control',
        type: 'rescue',
        specialization: 'Urban Flood Management',
        location: { lat: 28.5355, lng: 77.3910 },
        address: 'Sector 62, Noida',
        phone: '+91-9876543222',
        email: 'noida.flood@emergency.gov.in',
        teamLead: 'Engineer Gupta',
        resources: ['Water Pumps', 'Boats', 'Sandbags']
      },
      {
        name: 'Chandigarh Emergency Medical',
        type: 'medical',
        specialization: 'Emergency Medicine & Trauma',
        location: { lat: 30.7333, lng: 76.7794 },
        address: 'Sector 17, Chandigarh',
        phone: '+91-9876543223',
        email: 'chandigarh.medical@emergency.gov.in',
        teamLead: 'Dr. Singh',
        resources: ['Advanced Life Support', 'Trauma Kit', 'Oxygen Supply']
      },
      {
        name: 'Indore Fire Brigade',
        type: 'fire',
        specialization: 'Industrial Fire Fighting',
        location: { lat: 22.7196, lng: 75.8577 },
        address: 'Rajwada, Indore',
        phone: '+91-9876543224',
        email: 'indore.fire@emergency.gov.in',
        teamLead: 'Fire Officer Sharma',
        resources: ['Chemical Fire Equipment', 'Foam Cannon', 'Breathing Apparatus']
      },
      {
        name: 'Bhopal Disaster Response',
        type: 'emergency',
        specialization: 'Chemical Emergency Response',
        location: { lat: 23.2599, lng: 77.4126 },
        address: 'New Market, Bhopal',
        phone: '+91-9876543225',
        email: 'bhopal.disaster@emergency.gov.in',
        teamLead: 'Commander Tiwari',
        resources: ['Hazmat Suits', 'Decontamination Unit', 'Gas Detectors']
      },
      {
        name: 'Surat Flood Rescue',
        type: 'rescue',
        specialization: 'River Flood & Water Rescue',
        location: { lat: 21.1702, lng: 72.8311 },
        address: 'Tapi River, Surat',
        phone: '+91-9876543226',
        email: 'surat.flood@emergency.gov.in',
        teamLead: 'Captain Patel',
        resources: ['Rescue Boats', 'Life Jackets', 'Rope Rescue Equipment']
      }
    ];

    const createdTeams = await Team.insertMany(newTeams);
    console.log(`${createdTeams.length} new teams added`);

    // Add more disasters
    const newDisasters = [
      {
        type: 'flood',
        location: { lat: 28.5355, lng: 77.3910 },
        address: 'Yamuna Expressway, Noida',
        severity: 'critical',
        affectedPeople: 1200,
        description: 'Heavy monsoon rains causing severe waterlogging in residential areas. Roads completely submerged.',
        reportedBy: adminUser._id,
        status: 'reported',
        aiPrediction: {
          predictedSeverity: 'critical',
          confidence: 94,
          score: 17,
          factors: ['Type: flood', 'Critical population impact', 'Heavy rainfall', 'Urban drainage failure']
        },
        weatherData: {
          temperature: 28,
          humidity: 95,
          windSpeed: 12,
          description: 'heavy rain',
          alerts: ['Flood warning', 'Heavy rainfall alert']
        }
      },
      {
        type: 'fire',
        location: { lat: 28.4595, lng: 77.0266 },
        address: 'DLF Cyber Hub, Gurgaon',
        severity: 'high',
        affectedPeople: 800,
        description: 'Major fire outbreak in commercial building. Multiple floors affected. People trapped on upper floors.',
        reportedBy: adminUser._id,
        status: 'assigned',
        assignedTeam: createdTeams[0]._id,
        aiPrediction: {
          predictedSeverity: 'high',
          confidence: 91,
          score: 14,
          factors: ['Type: fire', 'High-rise building', 'People trapped', 'Commercial area']
        },
        weatherData: {
          temperature: 35,
          humidity: 45,
          windSpeed: 18,
          description: 'windy',
          alerts: ['High wind warning - fire spread risk']
        }
      },
      {
        type: 'fire',
        location: { lat: 22.7196, lng: 75.8577 },
        address: 'Industrial Area, Indore',
        severity: 'critical',
        affectedPeople: 300,
        description: 'Chemical plant fire with toxic smoke. Evacuation in progress. Risk of explosion.',
        reportedBy: adminUser._id,
        status: 'in_progress',
        assignedTeam: createdTeams[3]._id,
        aiPrediction: {
          predictedSeverity: 'critical',
          confidence: 96,
          score: 19,
          factors: ['Type: fire', 'Chemical hazard', 'Toxic smoke', 'Explosion risk']
        },
        weatherData: {
          temperature: 32,
          humidity: 60,
          windSpeed: 8,
          description: 'clear',
          alerts: []
        }
      },
      {
        type: 'flood',
        location: { lat: 21.1702, lng: 72.8311 },
        address: 'Tapi River Banks, Surat',
        severity: 'high',
        affectedPeople: 2000,
        description: 'River overflow due to dam release. Low-lying areas completely flooded. Emergency evacuation needed.',
        reportedBy: adminUser._id,
        status: 'reported',
        aiPrediction: {
          predictedSeverity: 'high',
          confidence: 89,
          score: 16,
          factors: ['Type: flood', 'River overflow', 'Large population', 'Dam release']
        },
        weatherData: {
          temperature: 30,
          humidity: 88,
          windSpeed: 10,
          description: 'cloudy',
          alerts: ['Flood warning', 'Dam release alert']
        }
      },
      {
        type: 'earthquake',
        location: { lat: 23.2599, lng: 77.4126 },
        address: 'Old City, Bhopal',
        severity: 'medium',
        affectedPeople: 500,
        description: 'Moderate earthquake causing building cracks. Some structures damaged. People evacuated as precaution.',
        reportedBy: adminUser._id,
        status: 'reported',
        aiPrediction: {
          predictedSeverity: 'medium',
          confidence: 85,
          score: 12,
          factors: ['Type: earthquake', 'Building damage', 'Moderate intensity']
        },
        weatherData: {
          temperature: 29,
          humidity: 65,
          windSpeed: 5,
          description: 'clear',
          alerts: []
        }
      },
      {
        type: 'landslide',
        location: { lat: 30.7333, lng: 76.7794 },
        address: 'Shivalik Hills, Chandigarh',
        severity: 'high',
        affectedPeople: 150,
        description: 'Heavy rains triggered landslide blocking main highway. Vehicles trapped. Rescue operation ongoing.',
        reportedBy: adminUser._id,
        status: 'assigned',
        assignedTeam: createdTeams[2]._id,
        aiPrediction: {
          predictedSeverity: 'high',
          confidence: 87,
          score: 13,
          factors: ['Type: landslide', 'Highway blocked', 'Vehicles trapped', 'Heavy rainfall']
        },
        weatherData: {
          temperature: 25,
          humidity: 92,
          windSpeed: 15,
          description: 'heavy rain',
          alerts: ['Landslide warning', 'Heavy rainfall alert']
        }
      }
    ];

    const createdDisasters = await Disaster.insertMany(newDisasters);
    console.log(`${createdDisasters.length} new disasters added`);

    // Show totals
    const totalTeams = await Team.countDocuments();
    const totalDisasters = await Disaster.countDocuments();
    
    console.log(`\nDatabase updated successfully!`);
    console.log(`Total teams: ${totalTeams}`);
    console.log(`Total disasters: ${totalDisasters}`);
    
  } catch (error) {
    console.error('Error adding data:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  addMoreData();
});