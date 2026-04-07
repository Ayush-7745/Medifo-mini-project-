const mongoose = require('mongoose');

const savedMedicineSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  medicineName: {
    type: String,
    required: [true, 'Please add a medicine name']
  },
  sourceTag: {
    type: String,
    default: 'Unknown Source'
  },
  isFavourite: {
    type: Boolean,
    default: false
  },
  savedAt: {
    type: Date,
    default: Date.now
  },
  lastViewedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SavedMedicine', savedMedicineSchema);
