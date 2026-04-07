const mongoose = require('mongoose');

// This model stores pre-seeded medicine data.
// It acts as a fallback when the external OpenFDA API returns no results.
// It also supports category-based filtering.
const medicineSchema = new mongoose.Schema({
  medicineName: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['Pharmaceutical', 'Home Remedies', 'Ayurvedic'],
    default: 'Pharmaceutical'
  },
  composition: {
    type: String,
    default: 'Information not available'
  },
  uses: {
    type: String,
    default: 'Information not available'
  },
  dosage: {
    type: String,
    default: 'Information not available'
  },
  sideEffects: {
    type: String,
    default: 'Information not available'
  },
  precautions: {
    type: String,
    default: 'Information not available'
  },
  warnings: {
    type: String,
    default: 'Information not available'
  },
  verifiedSource: {
    type: String,
    default: 'Medinfo Database'
  },
  verificationLabel: {
    type: String,
    default: 'Verified Information'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Medicine', medicineSchema);
