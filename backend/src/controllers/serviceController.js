const Service = require('../models/Service');
const User = require('../models/User');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;
    
    let query = { isActive: true };
    
    // Filter by category
    if (category) {
      query.category = category;
    }
    
    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    let services = Service.find(query).populate('provider', 'name email rating reviewCount avatar');
    
    // Sort
    if (sort === 'price-asc') {
      services = services.sort({ price: 1 });
    } else if (sort === 'price-desc') {
      services = services.sort({ price: -1 });
    } else if (sort === 'rating') {
      services = services.sort({ rating: -1 });
    } else {
      services = services.sort({ createdAt: -1 });
    }
    
    const result = await services;
    
    res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
// @access  Public
exports.getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('provider', 'name email phone rating reviewCount avatar bio');
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new service
// @route   POST /api/services
// @access  Private (Provider only)
exports.createService = async (req, res) => {
  try {
    req.body.provider = req.user.id;
    
    const service = await Service.create(req.body);
    
    // Add service to user's services array
    await User.findByIdAndUpdate(req.user.id, {
      $push: { services: service._id }
    });
    
    res.status(201).json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private (Provider only)
exports.updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }
    
    // Make sure user is service owner
    if (service.provider.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this service'
      });
    }
    
    service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private (Provider only)
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }
    
    // Make sure user is service owner
    if (service.provider.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this service'
      });
    }
    
    await service.deleteOne();
    
    // Remove service from user's services array
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { services: service._id }
    });
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get provider's services
// @route   GET /api/services/provider/:providerId
// @access  Public
exports.getProviderServices = async (req, res) => {
  try {
    const services = await Service.find({ 
      provider: req.params.providerId,
      isActive: true 
    }).populate('provider', 'name email rating reviewCount avatar');
    
    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
