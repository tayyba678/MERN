const express = require('express');
const Provider = require('../models/Provider');
const User = require('../models/User');
const { protect, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// POST /api/providers
// Private (provider) - Create or update provider profile for logged-in provider
router.post('/', protect, authorizeRoles('provider'), async (req, res) => {
  try {
    const { category, description, price, location } = req.body;
    if (!category || !description || price == null || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    let profile = await Provider.findOne({ user: req.user._id });
    if (profile) {
      // Update existing profile
      profile.category = category;
      profile.description = description;
      profile.price = price;
      profile.location = location;
      await profile.save();
      return res.json(profile);
    }

    // Create new profile
    profile = await Provider.create({ user: req.user._id, category, description, price, location });
    return res.status(201).json(profile);
  } catch (err) {
    console.error('Provider upsert error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/providers
// Public - List providers, optionally filter by category
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category) filter.category = new RegExp(`^${category}$`, 'i');

    const providers = await Provider.find(filter)
      .populate({ path: 'user', select: 'name email role' })
      .sort({ createdAt: -1 });

    return res.json(providers);
  } catch (err) {
    console.error('List providers error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/providers/me
// Private (provider) - Get own profile
router.get('/me', protect, authorizeRoles('provider'), async (req, res) => {
  try {
    const profile = await Provider.findOne({ user: req.user._id }).populate({ path: 'user', select: 'name email role' });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    return res.json(profile);
  } catch (err) {
    console.error('Get my profile error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/providers/:id
// Public - Get provider by profile id
router.get('/:id', async (req, res) => {
  try {
    const profile = await Provider.findById(req.params.id).populate({ path: 'user', select: 'name email role' });
    if (!profile) return res.status(404).json({ message: 'Provider not found' });
    return res.json(profile);
  } catch (err) {
    console.error('Get provider error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/providers/:id
// Private (provider) - Update own profile by id
router.put('/:id', protect, authorizeRoles('provider'), async (req, res) => {
  try {
    const { category, description, price, location } = req.body;
    const profile = await Provider.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Provider not found' });
    if (String(profile.user) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden: not your profile' });
    }

    if (category) profile.category = category;
    if (description) profile.description = description;
    if (price != null) profile.price = price;
    if (location) profile.location = location;

    await profile.save();
    return res.json(profile);
  } catch (err) {
    console.error('Update provider error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
