require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- Database Connection ---
// Replace process.env.MONGO_URI with your actual connection string for testing
// const MONGO_URI = 'mongodb+srv://<user>:<password>@cluster.mongodb.net/event-app?retryWrites=true&w=majority';
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- Mongoose Schema (Single Collection Strategy) ---
const requirementSchema = new mongoose.Schema({
  // Step 1: Basic Details
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  eventDate: { type: Date, required: true },
  location: { type: String, required: true },
  
  // The Switch: Who are we hiring?
  hiringCategory: { 
    type: String, 
    enum: ['planner', 'performer', 'crew'], 
    required: true 
  },

  // Step 2: Dynamic Details (Stored as a nested object)
  // We use a flexible Schema.Types.Mixed or a sub-schema. 
  // For this assignment, a simple object structure is sufficient and flexible.
  specificDetails: {
    // Potential fields based on category:
    // Planner: budget, guestCount
    // Performer: genre, duration
    // Crew: role, shiftHours
    type: Map, 
    of: String 
  },

  createdAt: { type: Date, default: Date.now }
});

const Requirement = mongoose.model('Requirement', requirementSchema);

// --- API Routes ---

// GET: Check API status
app.get('/', (req, res) => {
  res.send('Event Posting API is running...');
});

// GET: Fetch all requirements (with optional filtering)
// Usage: GET /api/requirements?category=crew
app.get('/api/requirements', async (req, res) => {
  try {
    const { category } = req.query;
    
    // Build query object based on whether a category filter is provided
    let filter = {};
    if (category) {
      filter.hiringCategory = category;
    }

    const requirements = await Requirement.find(filter).sort({ createdAt: -1 }); // Newest first
    
    res.status(200).json({
      success: true,
      count: requirements.length,
      data: requirements
    });

  } catch (error) {
    console.error('Fetch Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// POST: Create a new Requirement
app.post('/api/requirements', async (req, res) => {
  try {
    const { eventName, eventType, eventDate, location, hiringCategory, specificDetails } = req.body;

    // Basic Server-side validation
    if (!eventName || !hiringCategory) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newRequirement = new Requirement({
      eventName,
      eventType,
      eventDate,
      location,
      hiringCategory,
      specificDetails
    });

    const savedRequirement = await newRequirement.save();
    
    console.log(`📝 New entry created: [${hiringCategory}] ${eventName}`);
    res.status(201).json({ success: true, data: savedRequirement });

  } catch (error) {
    console.error('Save Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});