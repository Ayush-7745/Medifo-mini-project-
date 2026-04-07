const MedicineCache = require('../models/MedicineCache');
const Medicine = require('../models/Medicine');
const SearchHistory = require('../models/SearchHistory');
const SavedMedicine = require('../models/SavedMedicine');
const { fetchMedicineFromAPI } = require('../services/medicineApiService');
const { normalizeMedicineData } = require('../utils/normalizer');

// @desc    Search medicine
// @route   GET /api/medicine/search
// @access  Private (Customer)
const searchMedicine = async (req, res) => {
  try {
    const { name, category } = req.query;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        type: 'VALIDATION_ERROR',
        message: 'Please provide a medicine name'
      });
    }

    const lowercaseName = name.trim().toLowerCase();

    // 1. Check cache first for fast response
    let medicine = await MedicineCache.findOne({ medicineName: lowercaseName });

    if (!medicine) {
      let rawData = null;
      let fetchError = null;

      // 2. Try fetching from OpenFDA external API
      try {
        rawData = await fetchMedicineFromAPI(lowercaseName);
      } catch (err) {
        fetchError = err; // Save the error, try DB fallback next
      }

      if (rawData) {
        // 3a. Normalize and cache the API result
        const normalizedData = normalizeMedicineData(lowercaseName, rawData);
        medicine = await MedicineCache.create(normalizedData);
      } else {
        // 3b. API failed - search in seeded Medicine database as fallback
        const dbMed = await Medicine.findOne({ medicineName: lowercaseName });

        if (dbMed) {
          medicine = dbMed; // Use the local DB medicine directly
        } else if (fetchError) {
          // Both API and DB failed - throw the original API error
          throw fetchError;
        } else {
          // API returned nothing and DB has no match
          return res.status(404).json({
            success: false,
            type: 'NO_RESULTS',
            message: 'No verified FDA data found for this medicine. Try a generic name.'
          });
        }
      }
    }

    // 4. Apply optional category filter
    if (category && category !== 'All') {
      if (medicine.category && medicine.category !== category) {
        return res.status(404).json({
          success: false,
          type: 'NO_RESULTS',
          message: `No medicine found in category: ${category}`
        });
      }
    }

    // 5. Save to search history for logged-in customer
    if (req.user && req.user.role === 'customer') {
      await SearchHistory.create({
        userId: req.user._id,
        medicineName: lowercaseName
      });
    }

    return res.status(200).json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('SEARCH ERROR:', error);

    if (error.type === 'VALIDATION_ERROR') {
      return res.status(400).json({
        success: false,
        type: 'VALIDATION_ERROR',
        message: error.message
      });
    }

    if (error.type === 'NO_RESULTS') {
      return res.status(404).json({
        success: false,
        type: 'NO_RESULTS',
        message: error.message
      });
    }

    if (error.type === 'NETWORK_ERROR') {
      return res.status(503).json({
        success: false,
        type: 'NETWORK_ERROR',
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      type: 'SERVER_ERROR',
      message: 'Something went wrong while fetching medicine data.'
    });
  }
};

// @desc    List medicines with optional category filter
// @route   GET /api/medicine/list?category=Pharmaceutical
// @access  Private
const listMedicines = async (req, res) => {
  try {
    const { category } = req.query;
    const validCategories = ['Pharmaceutical', 'Home Remedies', 'Ayurvedic'];

    let filter = {};

    // Apply category filter if provided and not 'All'
    if (category && category !== 'All') {
      if (!validCategories.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `Invalid category. Valid options: All, ${validCategories.join(', ')}`
        });
      }
      filter.category = category;
    }

    const medicines = await Medicine.find(filter).sort({ medicineName: 1 });

    return res.status(200).json({
      success: true,
      count: medicines.length,
      category: category || 'All',
      data: medicines
    });
  } catch (error) {
    console.error('LIST ERROR:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching medicine list'
    });
  }};

// @desc    Save medicine
// @route   POST /api/medicine/save
// @access  Private (Customer)
const saveMedicine = async (req, res) => {
  try {
    const { medicineName, sourceTag } = req.body;

    if (!medicineName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide medicine name'
      });
    }

    const savedMed = await SavedMedicine.create({
      userId: req.user._id,
      medicineName,
      sourceTag: sourceTag || 'Verified Information'
    });

    res.status(201).json({
      success: true,
      data: savedMed
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error saving medicine'
    });
  }
};

// @desc    Get saved medicines
// @route   GET /api/medicine/saved
// @access  Private (Customer)
const getSavedMedicines = async (req, res) => {
  try {
    const saved = await SavedMedicine.find({ userId: req.user._id }).sort({
      savedAt: -1
    });

    res.status(200).json({
      success: true,
      count: saved.length,
      data: saved
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching saved medicines'
    });
  }
};

// @desc    Toggle favourite
// @route   PATCH /api/medicine/favourite/:id
// @access  Private (Customer)
const toggleFavourite = async (req, res) => {
  try {
    const saved = await SavedMedicine.findById(req.params.id);

    if (!saved) {
      return res.status(404).json({
        success: false,
        message: 'Saved medicine not found'
      });
    }

    if (saved.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized'
      });
    }

    saved.isFavourite = !saved.isFavourite;
    await saved.save();

    res.status(200).json({
      success: true,
      data: saved
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error toggling favourite'
    });
  }
};

// @desc    Delete saved medicine
// @route   DELETE /api/medicine/saved/:id
// @access  Private (Customer)
const deleteSavedMedicine = async (req, res) => {
  try {
    const saved = await SavedMedicine.findById(req.params.id);

    if (!saved) {
      return res.status(404).json({
        success: false,
        message: 'Saved medicine not found'
      });
    }

    if (saved.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized'
      });
    }

    await saved.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Removed from saved medicines'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting saved medicine'
    });
  }
};

// @desc    Get search history
// @route   GET /api/medicine/history
// @access  Private (Customer)
const getSearchHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find({ userId: req.user._id }).sort({
      searchedAt: -1
    });

    res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching history'
    });
  }
};

module.exports = {
  searchMedicine,
  listMedicines,
  saveMedicine,
  getSavedMedicines,
  toggleFavourite,
  deleteSavedMedicine,
  getSearchHistory
};