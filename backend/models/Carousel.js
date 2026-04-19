const mongoose = require('mongoose');

const carouselSchema = new mongoose.Schema({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  image: {
    url: { type: String, required: true },
    publicId: { type: String }
  },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Carousel', carouselSchema);
