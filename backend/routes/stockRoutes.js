const router = require('express').Router();
const { 
  updateStock,
  getMyStock,
  deleteStock 
} = require('../controllers/stockController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(authorize('medical'));

router.post('/update', updateStock);
router.get('/my', getMyStock);
router.delete('/:id', deleteStock);

module.exports = router;
