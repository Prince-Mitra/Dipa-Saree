const express = require('express');
const router = express.Router();
const Carousel = require('../models/Carousel');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// @GET /api/carousel - Get active carousel items
router.get('/', async (req, res) => {
  try {
    const items = await Carousel.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @POST /api/carousel - Admin add carousel
router.post('/', protect, adminOnly, upload.single('image'), async (req, res) => {
  try {
    const { title, subtitle, order, imageUrl } = req.body;
    let image = {};
    
    if (req.file) {
      image = { url: `/uploads/${req.file.filename}`, publicId: req.file.filename };
    } else if (imageUrl) {
      image = { url: imageUrl, publicId: '' };
    } else {
      return res.status(400).json({ success: false, message: 'Image is required' });
    }

    const item = await Carousel.create({ title, subtitle, image, order: order || 0 });
    res.status(201).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @PUT /api/carousel/:id - Admin update
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const item = await Carousel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @DELETE /api/carousel/:id - Admin delete
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Carousel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Carousel item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
