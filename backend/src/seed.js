const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Team = require('./models/Team');
const Disaster = require('./models/Disaster');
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

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Disaster.deleteMany({});

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@disaster.com',
      password: hashedPassword,
      phone: '+91-9876543210',
      role: 'admin'
    });

    // Create sample teams
    const teams = [
      {
        name: 'Delhi Fire Brigade',
        type: 'fire',
        specialization: 'Fire & Rescue Operations',
        location: { type: 'Point', coordinates: [77.2090, 28.6139] },
        address: 'Connaught Place, New Delhi',
        phone: '+91-9876543210',
        email: 'delhi.fire@emergency.gov.in',
        teamLead: 'Captain Sharma',
        resources: ['Fire Trucks', 'Rescue Equipment', 'Medical Kit']
      },
      {
        name: 'Mumbai Rescue Squad',
        type: 'rescue',
        specialization: 'Water Rescue & Emergency Response',
        location: { type: 'Point', coordinates: [72.8777, 19.0760] },
        address: 'Bandra, Mumbai',
        phone: '+91-9876543211',
        email: 'mumbai.rescue@emergency.gov.in',
        teamLead: 'Lt. Patel',
        resources: ['Boats', 'Diving Equipment', 'First Aid']
      },
      {
        name: 'Bangalore Emergency',
        type: 'medical',
        specialization: 'Medical Emergency & Trauma Care',
        location: { type: 'Point', coordinates: [77.5946, 12.9716] },
        address: 'MG Road, Bangalore',
        phone: '+91-9876543212',
        email: 'bangalore.medical@emergency.gov.in',
        teamLead: 'Dr. Kumar',
        resources: ['Ambulances', 'Medical Equipment', 'Paramedics']
      },
      {
        name: 'Chennai Police Emergency',
        type: 'police',
        specialization: 'Law Enforcement & Crowd Control',
        location: { type: 'Point', coordinates: [80.2707, 13.0827] },
        address: 'Marina Beach, Chennai',
        phone: '+91-9876543213',
        email: 'chennai.police@emergency.gov.in',
        teamLead: 'Inspector Raj',
        resources: ['Patrol Vehicles', 'Communication Equipment', 'Crowd Control']
      },
      {
        name: 'Kolkata Flood Response',
        type: 'rescue',
        specialization: 'Flood Management & Evacuation',
        location: { type: 'Point', coordinates: [88.3639, 22.5726] },
        address: 'Park Street, Kolkata',
        phone: '+91-9876543214',
        email: 'kolkata.flood@emergency.gov.in',
        teamLead: 'Major Singh',
        resources: ['Boats', 'Pumps', 'Evacuation Equipment']
      },
      {
        name: 'Hyderabad Disaster Response',
        type: 'emergency',
        specialization: 'Multi-Hazard Emergency Response',
        location: { type: 'Point', coordinates: [78.4867, 17.3850] },
        address: 'Hitech City, Hyderabad',
        phone: '+91-9876543215',
        email: 'hyderabad.emergency@emergency.gov.in',
        teamLead: 'Commander Reddy',
        resources: ['Helicopters', 'Heavy Machinery', 'Search & Rescue']
      },
      {
        name: 'Pune Fire & Rescue',
        type: 'fire',
        specialization: 'Fire Suppression & Urban Rescue',
        location: { type: 'Point', coordinates: [73.8567, 18.5204] },
        address: 'Shivajinagar, Pune',
        phone: '+91-9876543216',
        email: 'pune.fire@emergency.gov.in',
        teamLead: 'Chief Desai',
        resources: ['Fire Trucks', 'Ladder Trucks', 'Hazmat Equipment']
      },
      {
        name: 'Ahmedabad Medical Team',
        type: 'medical',
        specialization: 'Emergency Medical Services',
        location: { type: 'Point', coordinates: [72.5714, 23.0225] },
        address: 'CG Road, Ahmedabad',
        phone: '+91-9876543217',
        email: 'ahmedabad.medical@emergency.gov.in',
        teamLead: 'Dr. Shah',
        resources: ['Ambulances', 'ICU Equipment', 'Blood Bank']
      }
    ];

    const createdTeams = await Team.insertMany(teams);
    console.log(`${createdTeams.length} teams created`);

    // Create sample disasters
    const disasters = [
      {
        type: 'flood',
        location: { type: 'Point', coordinates: [77.2300, 28.6500] },
        address: 'Yamuna River, Delhi',
        severity: 'high',
        affectedPeople: 500,
        description: 'Heavy rainfall causing river overflow in residential areas',
        reportedBy: adminUser._id,
        status: 'reported'
      },
      {
        type: 'fire',
        location: { type: 'Point', coordinates: [72.8900, 19.0800] },
        address: 'Industrial Area, Mumbai',
        severity: 'critical',
        affectedPeople: 200,
        description: 'Industrial fire spreading to nearby buildings',
        reportedBy: adminUser._id,
        status: 'reported'
      }
    ];

    const createdDisasters = await Disaster.insertMany(disasters);
    console.log(`${createdDisasters.length} disasters created`);

    console.log('Database seeded successfully!');
    console.log('Admin login: admin@disaster.com / admin123');
    
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  seedData();
});