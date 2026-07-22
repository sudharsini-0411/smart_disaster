const mongoose = require('mongoose');
const Team = require('./models/Team');
require('dotenv').config();

const checkTeams = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
    
    const teams = await Team.find({});
    console.log(`\nTotal teams found: ${teams.length}\n`);
    
    teams.forEach((team, index) => {
      console.log(`${index + 1}. ${team.name}`);
      console.log(`   Type: ${team.type}`);
      console.log(`   Lead: ${team.teamLead}`);
      console.log(`   Location: ${team.location.lat}, ${team.location.lng}`);
      console.log(`   Phone: ${team.phone}\n`);
    });
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkTeams();