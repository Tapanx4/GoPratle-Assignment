const Requirement = require('../models/Requirement');

// @desc    Create a new requirement
// @route   POST /api/requirements
// @access  Public
const createRequirement = async (req, res, next) => {
  try {
    const { eventName, eventType, eventDate, location, hiringCategory, specificDetails } = req.body;

    // Basic Validation
    if (!eventName || !hiringCategory) {
      res.status(400);
      throw new Error('Missing required fields: eventName or hiringCategory');
    }

    const newRequirement = new Requirement({
      eventName,
      eventType,
      eventDate,
      location,
      hiringCategory,
      specificDetails
    });

    const savedDoc = await newRequirement.save();
    
    console.log(`📝 [${hiringCategory.toUpperCase()}] Saved: ${eventName}`);
    res.status(201).json({ success: true, data: savedDoc });

  } catch (error) {
    next(error); // Pass error to the middleware
  }
};

module.exports = {
  createRequirement,
};