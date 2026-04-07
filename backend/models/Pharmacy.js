const mongoose = require('mongoose');

const pharmacySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  pharmacyName: {
    type: String,
    required: [true, 'Please add a pharmacy name']
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  latitude: {
    type: Number,
    required: [true, 'Please add latitude']
  },
  longitude: {
    type: Number,
    required: [true, 'Please add longitude']
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number']
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Pharmacy', pharmacySchema);
