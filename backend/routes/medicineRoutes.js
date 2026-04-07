const router = require('express').Router();
const { 
  searchMedicine,
  listMedicines,
  saveMedicine,
  getSavedMedicines,
  toggleFavourite,
  deleteSavedMedicine,
  getSearchHistory 
} = require('../controllers/medicineController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// All medicine routes are protected
router.use(protect);

router.get('/search', searchMedicine);         // Search by name (with external API + DB fallback)
router.get('/list', listMedicines);            // Browse by category (Pharmaceutical, Home Remedies, Ayurvedic)
router.post('/save', authorize('customer'), saveMedicine);
router.get('/saved', authorize('customer'), getSavedMedicines);
router.patch('/favourite/:id', authorize('customer'), toggleFavourite);
router.delete('/saved/:id', authorize('customer'), deleteSavedMedicine);
router.get('/history', authorize('customer'), getSearchHistory);

module.exports = router;
