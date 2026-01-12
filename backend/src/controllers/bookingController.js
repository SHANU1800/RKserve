const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private (Client)
exports.createBooking = async (req, res) => {
  try {
    const { serviceId, notes, startDate } = req.body;
    
    const service = await Service.findById(serviceId);
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }
    
    // Prevent provider from booking their own service
    if (service.provider.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot book your own service'
      });
    }
    
    const booking = await Booking.create({
      service: serviceId,
      client: req.user.id,
      provider: service.provider,
      amount: service.price,
      notes,
      startDate: startDate || Date.now()
    });
    
    const populatedBooking = await Booking.findById(booking._id)
      .populate('service', 'title category price duration')
      .populate('client', 'name email phone')
      .populate('provider', 'name email phone');
    
    res.status(201).json({
      success: true,
      data: populatedBooking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all bookings for user
// @route   GET /api/bookings
// @access  Private
exports.getBookings = async (req, res) => {
  try {
    let query;
    
    if (req.user.role === 'client') {
      query = { client: req.user.id };
    } else {
      query = { provider: req.user.id };
    }
    
    const bookings = await Booking.find(query)
      .populate('service', 'title category price duration images')
      .populate('client', 'name email phone avatar')
      .populate('provider', 'name email phone avatar')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('service', 'title category price duration images description')
      .populate('client', 'name email phone avatar')
      .populate('provider', 'name email phone avatar bio');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    // Check if user is client or provider of this booking
    if (booking.client._id.toString() !== req.user.id && 
        booking.provider._id.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }
    
    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private (Provider)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    // Only provider can update status
    if (booking.provider.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this booking'
      });
    }
    
    booking.status = status;
    
    if (status === 'completed') {
      booking.completionDate = Date.now();
    }
    
    await booking.save();
    
    const updatedBooking = await Booking.findById(booking._id)
      .populate('service', 'title category price duration')
      .populate('client', 'name email phone')
      .populate('provider', 'name email phone');
    
    res.status(200).json({
      success: true,
      data: updatedBooking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add review to booking
// @route   POST /api/bookings/:id/review
// @access  Private (Client)
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    // Only client can add review
    if (booking.client.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to review this booking'
      });
    }
    
    // Only completed bookings can be reviewed
    if (booking.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Can only review completed bookings'
      });
    }
    
    booking.review = {
      rating,
      comment,
      createdAt: Date.now()
    };
    
    await booking.save();
    
    // Update service rating
    const service = await Service.findById(booking.service);
    const allBookings = await Booking.find({ 
      service: booking.service,
      'review.rating': { $exists: true }
    });
    
    const avgRating = allBookings.reduce((acc, item) => acc + item.review.rating, 0) / allBookings.length;
    
    service.rating = avgRating;
    service.reviewCount = allBookings.length;
    await service.save();
    
    // Update provider rating
    const provider = await User.findById(booking.provider);
    const providerBookings = await Booking.find({
      provider: booking.provider,
      'review.rating': { $exists: true }
    });
    
    const providerAvgRating = providerBookings.reduce((acc, item) => acc + item.review.rating, 0) / providerBookings.length;
    
    provider.rating = providerAvgRating;
    provider.reviewCount = providerBookings.length;
    await provider.save();
    
    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    // Check if user is client or provider
    if (booking.client.toString() !== req.user.id && 
        booking.provider.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }
    
    // Cannot cancel completed bookings
    if (booking.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel completed booking'
      });
    }
    
    booking.status = 'cancelled';
    await booking.save();
    
    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
