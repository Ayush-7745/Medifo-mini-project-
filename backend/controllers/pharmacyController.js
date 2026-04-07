const Pharmacy = require('../models/Pharmacy');
const Stock = require('../models/Stock');
const { calculateDistance } = require('../utils/distance');
const { rankPharmacies } = require('../utils/ranking');

// @desc    Create pharmacy profile
// @route   POST /api/pharmacy/create
// @access  Private (Medical)
const createPharmacy = async (req, res) => {
  try {
    const { pharmacyName, address, latitude, longitude, phone, rating } = req.body;

    // Check if user already has a pharmacy
    const existing = await Pharmacy.findOne({ userId: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Pharmacy profile already exists for this user' });
    }

    const pharmacy = await Pharmacy.create({
      userId: req.user._id,
      pharmacyName,
      address,
      latitude,
      longitude,
      phone,
      rating: rating || 0
    });

    res.status(201).json({ success: true, data: pharmacy });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error creating pharmacy profile' });
  }
};

// @desc    Get current user pharmacy
// @route   GET /api/pharmacy/me
// @access  Private (Medical)
const getMyPharmacy = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findOne({ userId: req.user._id });
    if (!pharmacy) {
      return res.status(404).json({ success: false, message: 'Pharmacy profile not found' });
    }
    res.status(200).json({ success: true, data: pharmacy });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error fetching pharmacy' });
  }
};

// @desc    Update pharmacy profile
// @route   PUT /api/pharmacy/update
// @access  Private (Medical)
const updatePharmacy = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!pharmacy) {
      return res.status(404).json({ success: false, message: 'Pharmacy profile not found' });
    }

    res.status(200).json({ success: true, data: pharmacy });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error updating pharmacy' });
  }
};

// @desc    Search nearby pharmacies for medicine
// @route   GET /api/pharmacy/search
// @access  Private (Customer)
const searchPharmacies = async (req, res) => {
  try {
    const { medicine, lat, lng } = req.query;

    if (!medicine || !lat || !lng) {
      return res.status(400).json({ success: false, message: 'Please provide medicine name, lat, and lng' });
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    // 1. Find all pharmacies
    const pharmacies = await Pharmacy.find();

    // 2. Find matching stock entries
    const medicineName = medicine.toLowerCase();
    const stocks = await Stock.find({ medicineName });

    // 3. Join Pharmacy and Stock data
    let results = [];

    for (let pharmacy of pharmacies) {
      const stockItem = stocks.find(s => s.pharmacyId.toString() === pharmacy._id.toString());
      
      // Calculate distance
      const distance = calculateDistance(userLat, userLng, pharmacy.latitude, pharmacy.longitude);

      results.push({
        _id: pharmacy._id,
        pharmacyName: pharmacy.pharmacyName,
        address: pharmacy.address,
        phone: pharmacy.phone,
        rating: pharmacy.rating,
        latitude: pharmacy.latitude,
        longitude: pharmacy.longitude,
        isVerified: pharmacy.isVerified,
        distanceKm: distance,
        quantity: stockItem ? stockItem.quantity : 0,
        stockStatus: stockItem ? stockItem.stockStatus : 'out_of_stock',
        lastUpdated: stockItem ? stockItem.updatedAt : null
      });
    }

    // 4. Rank the results (Stock Status > Distance > Rating)
    results = rankPharmacies(results);

    res.status(200).json({ success: true, count: results.length, data: results });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error searching pharmacies' });
  }
};

module.exports = {
  createPharmacy,
  getMyPharmacy,
  updatePharmacy,
  searchPharmacies
};
