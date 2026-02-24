const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  address: String,
  city: String,
  country: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  profileImage: String,
  createdAt: { type: Date, default: Date.now },
  verified: { type: Boolean, default: false }
});

const User = mongoose.model('User', userSchema);

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });

    if (adminExists) {
      console.log('ℹ️  Admin user already exists, skipping...');
      mongoose.connection.close();
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      phone: '+1234567890',
      address: '123 Admin St',
      city: 'Admin City',
      country: 'Admin Country',
      role: 'admin',
      verified: true
    });

    await admin.save();
    console.log('✅ Default admin user created!');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');

    // Also create a regular user for testing
    const userExists = await User.findOne({ email: 'user@example.com' });

    if (!userExists) {
      const hashedUserPassword = await bcrypt.hash('password123', 10);

      const user = new User({
        name: 'Test User',
        email: 'user@example.com',
        password: hashedUserPassword,
        phone: '+9876543210',
        address: '456 User St',
        city: 'User City',
        country: 'User Country',
        role: 'user',
        verified: true
      });

      await user.save();
      console.log('✅ Default user created!');
      console.log('   Email: user@example.com');
      console.log('   Password: password123');
    }

    mongoose.connection.close();
    console.log('\n✅ Database seeding completed!');

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run seed
seedDatabase();