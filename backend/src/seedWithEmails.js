const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Team = require('./models/Team');
const Disaster = require('./models/Disaster');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected to localhost:27017');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Disaster.deleteMany({});

    // Create admin users with admin keyword in email
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUsers = [
      {
        name: 'Suji Admin',
        email: 'suji.admin@gmail.com',
        password: hashedPassword,
        phone: '+91-9876543210',
        role: 'admin'
      },
      {
        name: 'Raj Admin',
        email: 'raj.admin@gmail.com',
        password: hashedPassword,
        phone: '+91-9876543211',
        role: 'admin'
      },
      {
        name: 'Priya Admin',
        email: 'priya.admin@gmail.com',
        password: hashedPassword,
        phone: '+91-9876543212',
        role: 'admin'
      }
    ];

    const createdAdmins = await User.insertMany(adminUsers);
    console.log(`${createdAdmins.length} admin users created`);

    // Create team member users with team keyword in email
    const teamPassword = await bcrypt.hash('team123', 10);
    const teamUsers = [
      {
        name: 'Captain Sharma',
        email: 'sharma.team@gmail.com',
        password: teamPassword,
        phone: '+91-9876543220',
        role: 'user'
      },
      {
        name: 'Lt. Patel',
        email: 'patel.team@gmail.com',
        password: teamPassword,
        phone: '+91-9876543221',
        role: 'user'
      },
      {
        name: 'Dr. Kumar',
        email: 'kumar.team@gmail.com',
        password: teamPassword,
        phone: '+91-9876543222',
        role: 'user'
      },
      {
        name: 'Inspector Raj',
        email: 'raj.team@gmail.com',
        password: teamPassword,
        phone: '+91-9876543223',
        role: 'user'
      },
      {
        name: 'Major Singh',
        email: 'singh.team@gmail.com',
        password: teamPassword,
        phone: '+91-9876543224',
        role: 'user'
      }
    ];

    const createdTeamUsers = await User.insertMany(teamUsers);
    console.log(`${createdTeamUsers.length} team users created`);

    // Create teams with team member emails
    const teams = [
      {
        name: 'Delhi Fire Brigade',
        type: 'fire',
        specialization: 'Fire & Rescue Operations',
        location: { lat: 28.6139, lng: 77.2090 },
        address: 'Connaught Place, New Delhi',
        phone: '+91-9876543220',
        email: 'sharma.team@gmail.com',
        teamLead: 'Captain Sharma',
        resources: ['Fire Trucks', 'Rescue Equipment', 'Medical Kit']
      },
      {
        name: 'Mumbai Rescue Squad',
        type: 'rescue',
        specialization: 'Water Rescue & Emergency Response',
        location: { lat: 19.0760, lng: 72.8777 },
        address: 'Bandra, Mumbai',
        phone: '+91-9876543221',
        email: 'patel.team@gmail.com',
        teamLead: 'Lt. Patel',
        resources: ['Boats', 'Diving Equipment', 'First Aid']
      },
      {
        name: 'Bangalore Emergency',
        type: 'medical',
        specialization: 'Medical Emergency & Trauma Care',
        location: { lat: 12.9716, lng: 77.5946 },
        address: 'MG Road, Bangalore',
        phone: '+91-9876543222',
        email: 'kumar.team@gmail.com',
        teamLead: 'Dr. Kumar',
        resources: ['Ambulances', 'Medical Equipment', 'Paramedics']
      },
      {
        name: 'Chennai Police Emergency',
        type: 'police',
        specialization: 'Law Enforcement & Crowd Control',
        location: { lat: 13.0827, lng: 80.2707 },
        address: 'Marina Beach, Chennai',
        phone: '+91-9876543223',
        email: 'raj.team@gmail.com',
        teamLead: 'Inspector Raj',
        resources: ['Patrol Vehicles', 'Communication Equipment', 'Crowd Control']
      },
      {
        name: 'Kolkata Flood Response',
        type: 'rescue',
        specialization: 'Flood Management & Evacuation',
        location: { lat: 22.5726, lng: 88.3639 },
        address: 'Park Street, Kolkata',
        phone: '+91-9876543224',
        email: 'singh.team@gmail.com',
        teamLead: 'Major Singh',
        resources: ['Boats', 'Pumps', 'Evacuation Equipment']
      }
    ];

    const createdTeams = await Team.insertMany(teams);
    console.log(`${createdTeams.length} teams created`);

    // Create sample disasters reported by admin
    const disasters = [
      {
        type: 'flood',
        location: { lat: 28.6500, lng: 77.2300 },
        address: 'Yamuna River, Delhi',
        severity: 'high',
        affectedPeople: 500,
        description: 'Heavy rainfall causing river overflow in residential areas',
        reportedBy: createdAdmins[0]._id,
        status: 'reported',
        aiPrediction: {
          predictedSeverity: 'high',
          confidence: 92,
          score: 15,
          factors: ['Type: flood', 'High population impact', 'Weather conditions']
        }
      },
      {
        type: 'fire',
        location: { lat: 19.0800, lng: 72.8900 },
        address: 'Industrial Area, Mumbai',
        severity: 'critical',
        affectedPeople: 200,
        description: 'Industrial fire spreading to nearby buildings',
        reportedBy: createdAdmins[1]._id,
        status: 'assigned',
        assignedTeam: createdTeams[1]._id,
        aiPrediction: {
          predictedSeverity: 'critical',
          confidence: 95,
          score: 18,
          factors: ['Type: fire', 'Industrial area', 'High wind conditions']
        }
      }
    ];

    const createdDisasters = await Disaster.insertMany(disasters);
    console.log(`${createdDisasters.length} disasters created`);

    console.log('\n=== DATABASE SEEDED SUCCESSFULLY ===');
    console.log('\nADMIN LOGINS (email contains "admin"):');
    adminUsers.forEach(admin => {
      console.log(`- ${admin.email} / admin123`);
    });
    
    console.log('\nTEAM MEMBER LOGINS (email contains "team"):');
    teamUsers.forEach(team => {
      console.log(`- ${team.email} / team123`);
    });
    
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  seedData();
});