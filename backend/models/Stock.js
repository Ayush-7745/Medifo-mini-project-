const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  pharmacyId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Pharmacy',
    required: true
  },
  medicineName: {
    type: String,
    required: [true, 'Please add the medicine name'],
    lowercase: true, // helps with search matching
    trim: true
  },
  quantity: {
    type: Number,
    required: [true, 'Please add a quantity'],
    min: 0,
    default: 0
  },
  stockStatus: {
    type: String,
    enum: ['available', 'limited', 'out_of_stock'],
    default: 'out_of_stock'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update stockStatus before saving based on quantity rules
stockSchema.pre('save', function(next) {
  if (this.quantity > 10) {
    this.stockStatus = 'available';
  } else if (this.quantity >= 1 && this.quantity <= 10) {
    this.stockStatus = 'limited';
  } else {
    this.stockStatus = 'out_of_stock';
  }
  
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Stock', stockSchema);
