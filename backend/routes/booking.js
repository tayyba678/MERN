const express = require('express');
const Booking = require('../models/Booking');
const Provider = require('../models/Provider');
const User = require('../models/User');
const { protect, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// POST /api/bookings
// Private (customer) - Create a new booking
router.post('/', protect, authorizeRoles('customer'), async (req, res) => {
  try {
    const { providerId, scheduledDate, address, notes } = req.body;
    if (!providerId) return res.status(400).json({ message: 'providerId is required' });

    const providerProfile = await Provider.findById(providerId).populate('user');
    if (!providerProfile) return res.status(404).json({ message: 'Provider not found' });
    const providerUser = providerProfile.user;
    if (!providerUser || providerUser.role !== 'provider') {
      return res.status(400).json({ message: 'Selected user is not a provider' });
    }

    const booking = await Booking.create({
      customer: req.user._id,
      provider: providerUser._id,
      providerProfile: providerProfile._id,
      scheduledDate: scheduledDate ? new Date(scheduledDate) : undefined,
      address,
      notes,
      status: 'pending',
    });

    const populated = await booking.populate([
      { path: 'customer', select: 'name email' },
      { path: 'provider', select: 'name email' },
      { path: 'providerProfile' },
    ]);

    return res.status(201).json(populated);
  } catch (err) {
    console.error('Create booking error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/bookings/customer
// Private (customer) - Get bookings of logged-in customer
router.get('/customer', protect, authorizeRoles('customer'), async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate({ path: 'provider', select: 'name email' })
      .populate({ path: 'providerProfile' })
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (err) {
    console.error('List customer bookings error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/bookings/provider
// Private (provider) - Get bookings for logged-in provider
router.get('/provider', protect, authorizeRoles('provider'), async (req, res) => {
  try {
    const bookings = await Booking.find({ provider: req.user._id })
      .populate({ path: 'customer', select: 'name email' })
      .populate({ path: 'providerProfile' })
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (err) {
    console.error('List provider bookings error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/bookings/:id/status
// Private (provider) - Update booking status with allowed transitions
router.patch('/:id/status', protect, authorizeRoles('provider'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: 'New status is required' });

    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (String(booking.provider) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden: not your booking' });
    }

    const allowed = {
      pending: ['accepted', 'cancelled'],
      accepted: ['completed', 'cancelled'],
      completed: [],
      cancelled: [],
    };

    if (!allowed[booking.status].includes(status)) {
      return res.status(400).json({ message: `Invalid transition from ${booking.status} to ${status}` });
    }

    booking.status = status;
    await booking.save();

    const populated = await booking.populate([
      { path: 'customer', select: 'name email' },
      { path: 'provider', select: 'name email' },
      { path: 'providerProfile' },
    ]);

    return res.json(populated);
  } catch (err) {
    console.error('Update booking status error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
