const router = require('express').Router();
const { 
  createPharmacy,
  getMyPharmacy,
  updatePharmacy,
  searchPharmacies 
} = require('../controllers/pharmacyController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);

router.post('/create', authorize('medical'), createPharmacy);
router.get('/me', authorize('medical'), getMyPharmacy);
router.put('/update', authorize('medical'), updatePharmacy);
router.get('/search', authorize('customer'), searchPharmacies);

module.exports = router;
