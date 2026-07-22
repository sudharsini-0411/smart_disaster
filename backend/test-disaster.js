const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Disaster = require('./src/models/Disaster');
const User = require('./src/models/User');

async function testDisasterCreation() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find a test user (or create one)
    let testUser = await User.findOne({ email: 'test@example.com' });
    if (!testUser) {
      testUser = new User({
        name: 'Test User',
        email: 'test@example.com',
        password: 'hashedpassword',
        phone: '1234567890',
        role: 'citizen'
      });
      await testUser.save();
      console.log('✅ Test user created');
    }

    // Create a test disaster
    const testDisaster = new Disaster({
      type: 'flood',
      severity: 'high',
      address: 'Test Address, Test City',
      location: {
        type: 'Point',
        coordinates: [77.2090, 28.6139] // [longitude, latitude] for Delhi
      },
      affectedPeople: 50,
      description: 'Test disaster report',
      reportedBy: testUser._id
    });

    const savedDisaster = await testDisaster.save();
    console.log('✅ Test disaster created successfully:', savedDisaster._id);

    // Verify the disaster was saved
    const foundDisaster = await Disaster.findById(savedDisaster._id).populate('reportedBy', 'name email');
    console.log('✅ Disaster retrieved:', {
      id: foundDisaster._id,
      type: foundDisaster.type,
      severity: foundDisaster.severity,
      reportedBy: foundDisaster.reportedBy.name
    });

    console.log('🎉 All tests passed! Database is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.errors) {
      console.error('Validation errors:', error.errors);
    }
  } finally {
    await mongoose.connection.close();
    console.log('📝 Database connection closed');
  }
}

testDisasterCreation();