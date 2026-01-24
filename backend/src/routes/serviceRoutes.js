import express from 'express';
import Service from '../models/Service.js';

const router = express.Router();

// GET all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find().populate('provider', '-password');
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET service by ID
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('provider', '-password');
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create service
router.post('/', async (req, res) => {
  try {
    const { title, description, price, category, provider, image } = req.body;

    if (!title || !description || !price || !category || !provider) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const service = new Service({
      title,
      description,
      price,
      category,
      provider,
      image: image || 'https://via.placeholder.com/300',
    });

    await service.save();
    const populatedService = await service.populate('provider', '-password');

    res.status(201).json({
      message: '✅ Service created successfully',
      service: populatedService,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update service
router.put('/:id', async (req, res) => {
  try {
    const { title, description, price, category, image, rating, reviewCount } = req.body;
    const updateData = {};

    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (price) updateData.price = price;
    if (category) updateData.category = category;
    if (image) updateData.image = image;
    if (rating !== undefined) updateData.rating = rating;
    if (reviewCount !== undefined) updateData.reviewCount = reviewCount;

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('provider', '-password');

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    res.json({ message: '✅ Service updated successfully', service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE service
router.delete('/:id', async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json({ message: '✅ Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
