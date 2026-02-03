const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema({
  // Step 1: Basic Details
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  eventDate: { type: Date, required: true },
  location: { type: String, required: true },
  
  // The Branching Logic Field
  hiringCategory: { 
    type: String, 
    enum: ['planner', 'performer', 'crew'], 
    required: true 
  },

  // Step 2: Dynamic Details
  // Using a Map allows flexible storage based on the category chosen
  specificDetails: {
    type: Map, 
    of: String 
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Requirement', requirementSchema, 'events');