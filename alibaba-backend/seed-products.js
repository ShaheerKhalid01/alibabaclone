const mongoose = require('mongoose');
require('dotenv').config();

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  image: String,
  category: String,
  discount: Number,
  rating: Number,
  reviews: Number,
  stock: Number,
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Electronics Products with Copyright-Free Images
const electronicsProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 25,
    rating: 4.8,
    reviews: 256,
    stock: 45
  },
  {
    name: 'Smartphone Pro Max',
    description: '6.7-inch AMOLED display, 5G connectivity, 128GB storage',
    price: 999.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 9,
    rating: 4.9,
    reviews: 512,
    stock: 30
  },
  {
    name: '4K Webcam',
    description: 'Ultra HD 4K webcam with auto-focus for streaming and conferencing',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1617638924702-92d37e439220?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 20,
    rating: 4.7,
    reviews: 189,
    stock: 25
  },
  {
    name: 'USB-C Fast Charger',
    description: '65W fast charging adapter for laptops and phones, GaN technology',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 28,
    rating: 4.6,
    reviews: 423,
    stock: 100
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches',
    price: 129.99,
    originalPrice: 169.99,
    image: 'https://images.unsplash.com/photo-1587829191301-dc798b83add3?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 23,
    rating: 4.8,
    reviews: 334,
    stock: 50
  },
  {
    name: 'Wireless Gaming Mouse',
    description: '16,000 DPI sensor, 70-hour battery, precision gaming mouse',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 20,
    rating: 4.7,
    reviews: 278,
    stock: 60
  },
  {
    name: 'Portable SSD 1TB',
    description: 'Ultra-fast USB 3.1 Gen 2 portable solid state drive',
    price: 129.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 27,
    rating: 4.8,
    reviews: 412,
    stock: 35
  },
  {
    name: 'Laptop Stand',
    description: 'Aluminum adjustable laptop stand for better ergonomics',
    price: 39.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 33,
    rating: 4.6,
    reviews: 198,
    stock: 75
  },
  {
    name: '27" 4K Monitor',
    description: 'IPS panel, 99% sRGB, USB-C with power delivery',
    price: 499.99,
    originalPrice: 699.99,
    image: 'https://images.unsplash.com/photo-1527720643612-d10d8be4f450?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 28,
    rating: 4.9,
    reviews: 567,
    stock: 20
  },
  {
    name: 'Wireless Charger',
    description: '15W Qi wireless charger for all compatible devices',
    price: 29.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1591290619762-d2b80df1d2ca?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 40,
    rating: 4.5,
    reviews: 301,
    stock: 90
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof 360° sound speaker, 12-hour battery life',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 30,
    rating: 4.7,
    reviews: 445,
    stock: 55
  },
  {
    name: 'USB Hub 7-in-1',
    description: 'Multi-port USB hub with 7 USB 3.0 ports and power adapter',
    price: 59.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop',
    category: 'Electronics',
    discount: 33,
    rating: 4.6,
    reviews: 289,
    stock: 80
  }
];

// Connect and seed
async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    const result = await Product.insertMany(electronicsProducts);
    console.log(`✅ Added ${result.length} electronics products!`);

    // Show summary
    console.log('\n📊 Products Added:');
    electronicsProducts.forEach(p => {
      console.log(`  • ${p.name} - $${p.price}`);
    });

    mongoose.connection.close();
    console.log('\n✅ Done!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedProducts();