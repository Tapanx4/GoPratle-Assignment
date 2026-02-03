require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
// Ensure we load .env even if running from root directory
require('dotenv').config({ path: path.join(__dirname, '.env') });

const Requirement = require('./models/Requirement');

const seedDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI is undefined. Make sure server/.env exists and contains the URI.");
    }

    // 1. Connect
    const conn = await mongoose.connect(uri);
    console.log('------------------------------------------------');
    console.log('✅ Connected to MongoDB');
    console.log(`📍 Host: ${conn.connection.host}`);
    console.log(`🗄️  DATABASE NAME: "${conn.connection.name}"`); // <--- CHECK THIS in your Atlas
    console.log('------------------------------------------------');

    // 2. Create a dummy entry
    const dummyReq = new Requirement({
      eventName: "Debug Entry - Check DB Location",
      eventType: "Debug",
      eventDate: new Date(),
      location: "Debug City",
      hiringCategory: "crew",
      specificDetails: {
        role: "Tester",
        shiftHours: "9-5"
      }
    });

    // 3. Save it
    const saved = await dummyReq.save();
    console.log('✅ Data saved successfully!');
    console.log(`📂 COLLECTION NAME: "${saved.collection.name}"`); // <--- CHECK THIS (should be 'events')
    console.log(`📄 Document ID: ${saved._id}`);
    console.log('------------------------------------------------');

    // 4. Exit
    process.exit();
  } catch (error) {
    console.error('❌ Error Details:', error);
    process.exit(1);
  }
};

seedDB();