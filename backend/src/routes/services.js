const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../config/auth');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  getProviderServices
} = require('../controllers/serviceController');

router.route('/')
  .get(getServices)
  .post(protect, authorize('provider'), createService);

router.route('/:id')
  .get(getService)
  .put(protect, authorize('provider'), updateService)
  .delete(protect, authorize('provider'), deleteService);

router.get('/provider/:providerId', getProviderServices);

module.exports = router;
