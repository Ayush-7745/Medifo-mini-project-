const mongoose = require('mongoose');

const medicineCacheSchema = new mongoose.Schema({
  medicineName: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  uses: String,
  dosage: String,
  sideEffects: String,
  precautions: String,
  warnings: [String],
  safetyWarnings: {
    not_for_children: Boolean,
    pregnancy_warning: Boolean,
    alcohol_warning: Boolean,
    overdose_warning: Boolean,
    doctor_consultation_note: String
  },
  verifiedSource: String,
  verificationLabel: String,
  disclaimer: String,
  cachedAt: {
    type: Date,
    default: Date.now,
    expires: 604800 // Cache expires after 7 days (604800 seconds)
  }
});

module.exports = mongoose.model('MedicineCache', medicineCacheSchema);
