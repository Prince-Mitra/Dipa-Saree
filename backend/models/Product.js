const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  shortDescription: {
    type: String,
    maxlength: 150
  },
  fabric: {
    type: String,
    required: true
  },
  design: {
    type: String
  },
  occasion: {
    type: String,
    enum: ['Wedding', 'Festival', 'Casual', 'Party', 'Office', 'Daily Wear', 'Bridal'],
    default: 'Casual'
  },
  color: {
    type: String
  },
  images: [{
    url: { type: String, required: true },
    publicId: { type: String }
  }],
  category: {
    type: String,
    enum: ['Silk', 'Cotton', 'Georgette', 'Chiffon', 'Linen', 'Banarasi', 'Kanjivaram', 'Designer', 'Others'],
    default: 'Others'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  whatsappNumber: {
    type: String,
    default: process.env.WHATSAPP_NUMBER || '919999999999'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
