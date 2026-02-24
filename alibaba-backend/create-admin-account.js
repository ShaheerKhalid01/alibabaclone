const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  city: { type: String },
  country: { type: String },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  profileImage: { type: String },
  createdAt: { type: Date, default: Date.now },
  verified: { type: Boolean, default: false }
});

const User = mongoose.model('User', userSchema);

async function createAdminAccount() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/alibaba-clone', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });

    if (existingAdmin) {
      console.log('✅ Admin account already exists');
      console.log('   Email: admin@example.com');
      console.log('   Password: password123');
      await mongoose.connection.close();
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create admin account
    const admin = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+1-800-ADMIN',
      address: 'Admin Office',
      city: 'Admin City',
      country: 'Admin Country',
      verified: true
    });

    await admin.save();

    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║  ✅ ADMIN ACCOUNT CREATED SUCCESSFULLY ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log('📧 Email:    admin@example.com');
    console.log('🔑 Password: password123');
    console.log('👤 Role:     admin');
    console.log('');
    console.log('Use these credentials to login to admin panel!');
    console.log('');

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error creating admin account:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
}

createAdminAccount();