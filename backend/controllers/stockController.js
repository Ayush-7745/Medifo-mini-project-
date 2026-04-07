const Stock = require('../models/Stock');
const Pharmacy = require('../models/Pharmacy');

// @desc    Add or Update stock
// @route   POST /api/stock/update
// @access  Private (Medical)
const updateStock = async (req, res) => {
  try {
    const { medicineName, quantity } = req.body;

    if (!medicineName || quantity === undefined) {
      return res.status(400).json({ success: false, message: 'Please provide medicineName and quantity' });
    }

    // Find pharmacy profile of logged-in medical user
    const pharmacy = await Pharmacy.findOne({ userId: req.user._id });

    if (!pharmacy) {
      return res.status(404).json({ success: false, message: 'Pharmacy profile not found. Please create one first.' });
    }

    const lowercaseMedName = medicineName.toLowerCase();

    // Check if stock entry already exists for same medicine
    let stockEntry = await Stock.findOne({ 
      pharmacyId: pharmacy._id, 
      medicineName: lowercaseMedName 
    });

    if (stockEntry) {
      stockEntry.quantity = quantity;
      await stockEntry.save();
    } else {
      stockEntry = await Stock.create({
        pharmacyId: pharmacy._id,
        medicineName: lowercaseMedName,
        quantity
      });
    }

    res.status(200).json({ success: true, data: stockEntry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error updating stock' });
  }
};

// @desc    Get pharmacy stock
// @route   GET /api/stock/my
// @access  Private (Medical)
const getMyStock = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findOne({ userId: req.user._id });

    if (!pharmacy) {
      return res.status(404).json({ success: false, message: 'Pharmacy profile not found' });
    }

    const stock = await Stock.find({ pharmacyId: pharmacy._id }).sort({ medicineName: 1 });
    res.status(200).json({ success: true, count: stock.length, data: stock });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error fetching stock' });
  }
};

// @desc    Delete stock entry
// @route   DELETE /api/stock/:id
// @access  Private (Medical)
const deleteStock = async (req, res) => {
  try {
    const stock = await Stock.findById(req.params.id);

    if (!stock) {
      return res.status(404).json({ success: false, message: 'Stock entry not found' });
    }

    const pharmacy = await Pharmacy.findOne({ userId: req.user._id });

    if (!pharmacy || stock.pharmacyId.toString() !== pharmacy._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await stock.deleteOne();

    res.status(200).json({ success: true, message: 'Stock entry deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error deleting stock' });
  }
};

module.exports = {
  updateStock,
  getMyStock,
  deleteStock
};
