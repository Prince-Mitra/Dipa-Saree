const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');
const Carousel = require('./models/Carousel');

const sampleProducts = [
  {
    name: 'Kanjivaram Silk Saree',
    description: 'A timeless Kanjivaram silk saree handwoven with pure mulberry silk and real gold zari. This exquisite piece features traditional temple borders and intricate peacock motifs, making it perfect for weddings and grand occasions.',
    shortDescription: 'Pure silk, gold zari, traditional temple border',
    fabric: 'Pure Kanjivaram Silk',
    design: 'Temple Border with Peacock Motifs',
    occasion: 'Wedding',
    color: 'Deep Red & Gold',
    category: 'Kanjivaram',
    isFeatured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' }
    ]
  },
  {
    name: 'Banarasi Brocade Saree',
    description: 'Handcrafted in Varanasi by master weavers, this Banarasi brocade saree features gorgeous floral patterns with real silver zari work. A perfect blend of tradition and luxury.',
    shortDescription: 'Silver zari brocade, Varanasi weave',
    fabric: 'Banarasi Silk',
    design: 'Floral Brocade with Silver Zari',
    occasion: 'Festival',
    color: 'Royal Blue & Silver',
    category: 'Banarasi',
    isFeatured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' }
    ]
  },
  {
    name: 'Designer Georgette Saree',
    description: 'Contemporary designer georgette saree with hand-painted floral embroidery and sequence work. Lightweight yet glamorous, ideal for parties and evening events.',
    shortDescription: 'Embroidered georgette, party wear',
    fabric: 'Premium Georgette',
    design: 'Hand-Painted Floral Embroidery',
    occasion: 'Party',
    color: 'Emerald Green',
    category: 'Georgette',
    isFeatured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' }
    ]
  },
  {
    name: 'Tussar Silk Printed Saree',
    description: 'Natural Tussar silk saree with vibrant block prints. Lightweight and breathable, it offers a perfect mix of comfort and elegance for festive wear.',
    shortDescription: 'Block printed Tussar, festive collection',
    fabric: 'Natural Tussar Silk',
    design: 'Hand Block Printing',
    occasion: 'Festival',
    color: 'Mustard Yellow',
    category: 'Silk',
    images: [
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' }
    ]
  },
  {
    name: 'Chanderi Cotton Silk Saree',
    description: 'Graceful Chanderi cotton silk saree with delicate zari woven borders and small butis all over. Perfect for office wear and casual gatherings.',
    shortDescription: 'Zari woven Chanderi, everyday elegance',
    fabric: 'Chanderi Cotton Silk',
    design: 'Zari Buti with Woven Border',
    occasion: 'Office',
    color: 'Pastel Pink',
    category: 'Cotton',
    images: [
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' }
    ]
  },
  {
    name: 'Bridal Lehenga Saree',
    description: 'A stunning bridal saree crafted with premium raw silk base adorned with heavy embroidery, stone work and intricate mirror work. This masterpiece is designed to make every bride shine.',
    shortDescription: 'Heavy embroidery, stone work, bridal special',
    fabric: 'Raw Silk',
    design: 'Heavy Embroidery with Mirror & Stone Work',
    occasion: 'Bridal',
    color: 'Bridal Red & Gold',
    category: 'Designer',
    isFeatured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=600', publicId: '' },
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', publicId: '' }
    ]
  }
];

const carouselItems = [
  { title: 'New Arrivals', subtitle: 'Exclusive Kanjivaram Collection', image: { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=1200' }, order: 1 },
  { title: 'Bridal Special', subtitle: 'Make Your Wedding Unforgettable', image: { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200' }, order: 2 },
  { title: 'Festival Collection', subtitle: 'Celebrate in Style', image: { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=1200' }, order: 3 }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dipa-saree');
  console.log('Connected to MongoDB');

  // Create admin user
  await User.deleteMany({ role: 'admin' });
  const adminPhone = process.env.ADMIN_PHONE || '9999999999';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  await User.create({
    name: 'Admin',
    phone: adminPhone,
    password: adminPassword,
    role: 'admin'
  });
  console.log(`✅ Admin created: phone=${adminPhone}, password=${adminPassword}`);

  // Seed products
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log('✅ Sample products seeded');

  // Seed carousel
  await Carousel.deleteMany({});
  await Carousel.insertMany(carouselItems);
  console.log('✅ Carousel seeded');

  mongoose.disconnect();
  console.log('🎉 Seed complete!');
}

seed().catch(console.error);
