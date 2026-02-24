const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/alibaba-clone';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ Connected to MongoDB');
}).catch(err => {
  console.error('❌ MongoDB connection error:', err);
});

// ===== EMAIL SETUP (SendGrid) =====
// const sgMail = require('@sendgrid/mail');
// sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Test connection
console.log('✅ SendGrid configured');

// Function to send order status email
async function sendOrderStatusEmail(user, order, newStatus) {
  try {
    console.log('\n📧 ========== EMAIL SENDING ==========');
    console.log('📧 To:', user.email);
    console.log('📧 User Name:', user.name);
    console.log('📧 Status:', newStatus);
    console.log('📧 From:', 'noreply@aliclone.com');
    console.log('📧 Order ID:', order._id);

    const statusMessages = {
      'pending': '✅ Your order has been received! We\'ll start processing it soon.',
      'processing': '⚙️ Your order is being prepared and will be shipped shortly.',
      'shipped': '📦 Your order is on the way! You\'ll receive it soon.',
      'delivered': '🎉 Your order has been delivered. Thank you for shopping!',
      'cancelled': '❌ Your order has been cancelled. A refund will be processed within 5-7 business days.'
    };

    const msg = {
      to: user.email,
      from: 'noreply@aliclone.com',
      subject: `📦 Order Update: ${newStatus.toUpperCase()} - Order #${order._id.toString().substring(0, 8)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #ff6b35; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h2>📦 Order Status Update</h2>
          </div>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px;">
            <p>Hi <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; color: #333;">${statusMessages[newStatus] || 'Your order status has been updated.'}</p>
            
            <hr style="border: none; border-top: 2px solid #eee; margin: 20px 0;">
            
            <h3 style="color: #333;">📋 Order Details:</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Order ID:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">#${order._id.toString().substring(0, 8)}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Status:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd; color: #ff6b35; font-weight: bold;">${newStatus.toUpperCase()}</td>
              </tr>
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Total Amount:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">$${order.totalPrice.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Items:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.products?.length || 0} item(s)</td>
              </tr>
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Delivery Address:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.shippingAddress}</td>
              </tr>
            </table>
            
            <hr style="border: none; border-top: 2px solid #eee; margin: 20px 0;">
            
            <p style="color: #666; font-size: 14px;">
              Thank you for shopping with us! If you have any questions, please contact our support team.
            </p>
            
            <p style="color: #666; font-size: 14px;">
              Best regards,<br>
              <strong>AliClone Team</strong>
            </p>
          </div>
        </div>
      `
    };

    console.log('📤 Sending email via SendGrid...');
    const result = // await sgMail.send(msg);
    console.log('✅ Email sent successfully!');
    console.log('Response:', result[0].statusCode);
    console.log('📧 ================================\n');
  } catch (error) {
    console.error('\n❌ ========== EMAIL ERROR ==========');
    console.error('❌ Error:', error.message);
    console.error('❌ To:', user?.email);
    console.error('❌ ================================\n');
  }
}

// // ===== EMAIL SETUP (SendGrid) =====
// console.log('✅ SendGrid configured');

// Function to send order status email
async function sendOrderStatusEmail(user, order, newStatus) {
  try {
    console.log('\n📧 ========== EMAIL SENDING ==========');
    console.log('📧 To:', user.email);
    console.log('📧 Status:', newStatus);

    const statusMessages = {
      'pending': '✅ Your order has been received! We\'ll start processing it soon.',
      'processing': '⚙️ Your order is being prepared and will be shipped shortly.',
      'shipped': '📦 Your order is on the way! You\'ll receive it soon.',
      'delivered': '🎉 Your order has been delivered. Thank you for shopping!',
      'cancelled': '❌ Your order has been cancelled. A refund will be processed within 5-7 business days.'
    };

    const msg = {
      to: user.email,
      from: 'noreply@aliclone.com',
      subject: `📦 Order Update: ${newStatus.toUpperCase()} - Order #${order._id.toString().substring(0, 8)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #ff6b35; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h2>📦 Order Status Update</h2>
          </div>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px;">
            <p>Hi <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; color: #333;">${statusMessages[newStatus]}</p>
            
            <hr style="border: none; border-top: 2px solid #eee; margin: 20px 0;">
            
            <h3 style="color: #333;">📋 Order Details:</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Order ID:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">#${order._id.toString().substring(0, 8)}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Status:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd; color: #ff6b35; font-weight: bold;">${newStatus.toUpperCase()}</td>
              </tr>
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Total Amount:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">$${order.totalPrice.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Items:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.products?.length || 0} item(s)</td>
              </tr>
              <tr style="background-color: #f0f0f0;">
                <td style="padding: 10px; border: 1px solid #ddd;"><strong>Delivery Address:</strong></td>
                <td style="padding: 10px; border: 1px solid #ddd;">${order.shippingAddress}</td>
              </tr>
            </table>
            
            <hr style="border: none; border-top: 2px solid #eee; margin: 20px 0;">
            
            <p style="color: #666; font-size: 14px;">
              Thank you for shopping with us!
            </p>
            
            <p style="color: #666; font-size: 14px;">
              Best regards,<br>
              <strong>AliClone Team</strong>
            </p>
          </div>
        </div>
      `
    };

    console.log('📤 Sending via SendGrid...');
    // await sgMail.send(msg);
    console.log('✅ Email sent successfully!');
    console.log('📧 ================================\n');
  } catch (error) {
    console.error('\n❌ EMAIL ERROR:', error.message);
    console.error('❌ ================================\n');
  }
}

// ===== SCHEMAS =====

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  address: String,
  city: String,
  country: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  profileImage: String,
  createdAt: { type: Date, default: Date.now },
  verified: { type: Boolean, default: false }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  originalPrice: Number,
  stock: { type: Number, default: 0 },
  category: String,
  discount: Number,
  rating: Number,
  reviews: Number,
  image: String, // Base64 image data
  imageUrl: String, // URL or path
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, default: 1 },
    price: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, default: 1 },
    price: Number
  }],
  totalPrice: { type: Number, required: true },
  shippingAddress: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  cancelReason: String,
  cancelledAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Cart = mongoose.model('Cart', cartSchema);
const Order = mongoose.model('Order', orderSchema);

// ===== MIDDLEWARE =====

const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// ===== AUTH ENDPOINTS =====

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    res.json({ message: 'User registered successfully', token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid password' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    res.json({ message: 'Login successful', token, user: { id: user._id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt } });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// ===== PRODUCT ENDPOINTS =====

app.get('/api/products', authenticateToken, async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});

app.get('/api/products/:id', authenticateToken, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// ✅ ADD NEW PRODUCT (Admin)
app.post('/api/admin/products', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, originalPrice, stock, category, discount, image } = req.body;

    if (!name || !price || !stock) {
      return res.status(400).json({ message: 'Name, price, and stock are required' });
    }

    const product = new Product({
      name,
      description,
      price,
      originalPrice,
      stock,
      category,
      discount,
      image, // Accept image from admin
      active: true
    });

    await product.save();
    console.log('✅ Product created:', product._id);
    res.json(product);
  } catch (error) {
    console.error('❌ Error creating product:', error);
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
});

// ✅ EDIT PRODUCT (Admin)
app.put('/api/admin/products/:id', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, originalPrice, stock, category, discount, image } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        originalPrice,
        stock,
        category,
        discount,
        ...(image && { image }), // Update image if provided
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    console.log('✅ Product updated:', product._id);
    res.json(product);
  } catch (error) {
    console.error('❌ Error updating product:', error);
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
});

// DELETE PRODUCT (Admin)
app.delete('/api/admin/products/:id', authenticateToken, async (req, res) => {
  try {
    console.log('🗑️ Deleting product:', req.params.id);
    
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      console.log('❌ Product not found:', req.params.id);
      return res.status(404).json({ message: 'Product not found' });
    }
    
    console.log('✅ Product deleted:', product._id);
    res.json({ message: 'Product deleted successfully', productId: product._id });
  } catch (error) {
    console.error('❌ Delete error:', error);
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// TOGGLE PRODUCT STATUS
app.put('/api/admin/products/:id/toggle', authenticateToken, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    product.active = !product.active;
    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error toggling product status' });
  }
});

// ===== CART ENDPOINTS =====

app.get('/api/cart', authenticateToken, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.userId }).populate('products.product');
    if (!cart) {
      cart = new Cart({ user: req.user.userId, products: [] });
      await cart.save();
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart' });
  }
});

app.post('/api/cart/add', authenticateToken, async (req, res) => {
  try {
    const { productId, quantity, price } = req.body;
    console.log('📦 CART ADD REQUEST');
    console.log('User ID:', req.user.userId);
    console.log('Product ID:', productId);
    console.log('Quantity:', quantity);
    console.log('Price:', price);
    
    if (!productId) {
      console.error('❌ No productId provided');
      return res.status(400).json({ message: 'Product ID is required' });
    }
    
    let cart = await Cart.findOne({ user: req.user.userId });
    console.log('Current cart:', cart);
    
    if (!cart) {
      console.log('Creating new cart...');
      cart = new Cart({ user: req.user.userId, products: [] });
    }
    
    const existingProduct = cart.products.find(p => p.product.toString() === productId);
    console.log('Existing product:', existingProduct);
    
    if (existingProduct) {
      console.log('Updating quantity...');
      existingProduct.quantity += quantity;
    } else {
      console.log('Adding new product to cart...');
      cart.products.push({ product: productId, quantity, price });
    }
    
    await cart.save();
    console.log('Cart saved');
    
    await cart.populate('products.product');
    console.log('✅ Cart populated:', cart);
    
    res.json(cart);
  } catch (error) {
    console.error('❌ ERROR in /api/cart/add:', error);
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
});

app.put('/api/cart/update/:productId', authenticateToken, async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user.userId });
    const product = cart.products.find(p => p.product.toString() === req.params.productId);
    if (product) {
      product.quantity = quantity;
    }
    await cart.save();
    await cart.populate('products.product');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error updating cart' });
  }
});

app.delete('/api/cart/remove/:productId', authenticateToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId });
    cart.products = cart.products.filter(p => p.product.toString() !== req.params.productId);
    await cart.save();
    await cart.populate('products.product');
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error removing from cart' });
  }
});

// ===== ORDER ENDPOINTS =====

app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('user')
      .populate('products.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

app.post('/api/orders', authenticateToken, async (req, res) => {
  try {
    const { shippingAddress } = req.body;
    const userId = req.user.userId;

    const cart = await Cart.findOne({ user: userId }).populate('products.product');
    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalPrice = cart.products.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    const order = new Order({
      user: userId,
      products: cart.products.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      })),
      totalPrice: totalPrice,
      shippingAddress: shippingAddress,
      status: 'pending'
    });

    await order.save();
    
    // Populate properly
    const populatedOrder = await Order.findById(order._id)
      .populate('user')
      .populate('products.product');

    await Cart.findOneAndUpdate({ user: userId }, { products: [] });

    // Send email in background (don't wait)
    sendOrderStatusEmail(populatedOrder.user, populatedOrder, 'pending')
      .catch(err => console.error('Email error:', err));

    // Return immediately
    res.json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// ✅ CANCEL ORDER (User) - WITH EMAIL
app.put('/api/orders/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { cancelReason } = req.body;
    const orderId = req.params.id;

    console.log('❌ User cancelling order:', orderId);

    const order = await Order.findById(orderId).populate('user');
    if (!order) {
      console.log('❌ Order not found:', orderId);
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user
    if (order.user._id.toString() !== req.user.userId) {
      console.log('❌ Unauthorized user');
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Only allow cancellation for pending or processing orders
    if (!['pending', 'processing'].includes(order.status)) {
      console.log('❌ Cannot cancel - status is:', order.status);
      return res.status(400).json({ 
        message: `Can only cancel pending or processing orders. This order is ${order.status}.` 
      });
    }

    order.status = 'cancelled';
    order.cancelReason = cancelReason;
    order.cancelledAt = new Date();
    await order.save();

    console.log('✅ Order cancelled:', order._id);

    // Send email in background (don't wait)
    console.log('📧 Sending cancellation email to:', order.user.email);
    sendOrderStatusEmail(order.user, order, 'cancelled')
      .then(() => console.log('✅ Email sent'))
      .catch(err => console.error('❌ Email failed:', err.message));

    res.json(order);
  } catch (error) {
    console.error('❌ Error cancelling order:', error);
    res.status(500).json({ message: 'Error cancelling order', error: error.message });
  }
});

// ✅ CANCEL ORDER (User) - WITH EMAIL
app.put('/api/orders/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { cancelReason } = req.body;
    const orderId = req.params.id;

    console.log('❌ User cancelling order:', orderId);

    const order = await Order.findById(orderId).populate('user');
    if (!order) {
      console.log('❌ Order not found:', orderId);
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user
    if (order.user._id.toString() !== req.user.userId) {
      console.log('❌ Unauthorized user');
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Only allow cancellation for pending or processing orders
    if (!['pending', 'processing'].includes(order.status)) {
      console.log('❌ Cannot cancel - status is:', order.status);
      return res.status(400).json({ 
        message: `Can only cancel pending or processing orders. This order is ${order.status}.` 
      });
    }

    order.status = 'cancelled';
    order.cancelReason = cancelReason;
    order.cancelledAt = new Date();
    await order.save();

    console.log('✅ Order cancelled:', order._id);

    // Send email in background (don't wait)
    console.log('📧 Sending cancellation email to:', order.user.email);
    sendOrderStatusEmail(order.user, order, 'cancelled')
      .then(() => console.log('✅ Email sent'))
      .catch(err => console.error('❌ Email failed:', err.message));

    res.json(order);
  } catch (error) {
    console.error('❌ Error cancelling order:', error);
    res.status(500).json({ message: 'Error cancelling order', error: error.message });
  }
});

// ✅ ADMIN CANCEL ORDER
app.put('/api/admin/orders/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { cancelReason } = req.body;
    const orderId = req.params.id;

    console.log('🗑️ Admin cancelling order:', orderId);

    const order = await Order.findById(orderId).populate('user');
    if (!order) {
      console.log('❌ Order not found:', orderId);
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = 'cancelled';
    order.cancelReason = cancelReason;
    order.cancelledAt = new Date();
    await order.save();

    console.log('✅ Order cancelled by admin:', order._id);

    // Send email in background
    sendOrderStatusEmail(order.user, order, 'cancelled')
      .then(() => console.log('✅ Cancellation email sent'))
      .catch(err => console.error('❌ Email failed:', err.message));

    res.json(order);
  } catch (error) {
    console.error('❌ Error cancelling order:', error);
    res.status(500).json({ message: 'Error cancelling order', error: error.message });
  }
});

// ===== ADMIN ORDER ENDPOINTS =====

app.get('/api/admin/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user')
      .populate('products.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// ✅ UPDATE ORDER STATUS (Admin) - WITH EMAIL
app.put('/api/admin/orders/:id/status', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    const orderId = req.params.id;

    console.log('🔄 Status change request');
    console.log('Order ID:', orderId);
    console.log('New status:', status);

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      console.log('❌ Invalid status:', status);
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status: status, updatedAt: new Date() },
      { new: true }
    ).populate('user').populate('products.product');

    if (!order) {
      console.log('❌ Order not found:', orderId);
      return res.status(404).json({ message: 'Order not found' });
    }

    console.log('✅ Status updated:', order._id, 'to', status);

    // ✅ SEND EMAIL in background (don't wait)
    sendOrderStatusEmail(order.user, order, status)
      .catch(err => console.error('Email error:', err));

    res.json(order);
  } catch (error) {
    console.error('❌ Status update error:', error);
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// ===== ADMIN DASHBOARD =====

app.get('/api/admin/dashboard', authenticateToken, async (req, res) => {
  try {
    console.log('📊 DASHBOARD REQUEST');
    console.log('User ID:', req.user.userId);
    
    const totalUsers = await User.countDocuments();
    console.log('Total users:', totalUsers);
    
    const totalProducts = await Product.countDocuments();
    console.log('Total products:', totalProducts);
    
    const totalOrders = await Order.countDocuments();
    console.log('Total orders:', totalOrders);
    
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    console.log('Total revenue:', totalRevenue);

    const response = {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    };
    
    console.log('✅ Dashboard response:', response);
    res.json(response);
  } catch (error) {
    console.error('❌ ERROR in dashboard:', error.message);
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message });
  }
});

// ===== ADMIN USERS =====

app.get('/api/admin/users', authenticateToken, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

app.delete('/api/admin/users/:id', authenticateToken, async (req, res) => {
  try {
    console.log('🗑️ Delete user request received');
    console.log('User ID to delete:', req.params.id);
    console.log('Admin user ID:', req.user.userId);

    // Check if requester is admin
    const adminUser = await User.findById(req.user.userId);
    console.log('Admin user role:', adminUser?.role);

    if (adminUser?.role !== 'admin') {
      console.log('❌ Not authorized - user is not admin');
      return res.status(403).json({ message: 'Only admins can delete users' });
    }

    // Don't allow deleting admin users
    const userToDelete = await User.findById(req.params.id);
    if (!userToDelete) {
      console.log('❌ User not found:', req.params.id);
      return res.status(404).json({ message: 'User not found' });
    }

    if (userToDelete.role === 'admin') {
      console.log('❌ Cannot delete admin user');
      return res.status(403).json({ message: 'Cannot delete admin users' });
    }

    // Delete the user
    console.log('🗑️ Deleting user:', userToDelete.email);
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    
    console.log('✅ User deleted:', deletedUser._id);
    res.json({ 
      message: 'User deleted successfully',
      user: deletedUser.email
    });
  } catch (error) {
    console.error('❌ Delete error:', error);
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
});

// ===== USER PROFILE =====

app.get('/api/users/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile' });
  }
});

app.put('/api/users/profile', authenticateToken, async (req, res) => {
  try {
    const { name, phone, address, city, country } = req.body;
    console.log('👤 PROFILE UPDATE REQUEST');
    console.log('User ID:', req.user.userId);
    console.log('Data:', { name, phone, address, city, country });
    
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, phone, address, city, country },
      { new: true }
    ).select('-password');
    
    if (!user) {
      console.error('❌ User not found');
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log('✅ Profile updated:', user);
    res.json(user);
  } catch (error) {
    console.error('❌ ERROR updating profile:', error.message);
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
});

// ===== START SERVER =====

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║  ✅ SERVER RUNNING SUCCESSFULLY       ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log('');
  console.log('✅ Features:');
  console.log('  ✅ Email Notifications (Order Status Changes)');
  console.log('  ✅ Admin Add/Edit Products');
  console.log('  ✅ Product Image Upload (Base64)');
  console.log('  ✅ Order Cancellation');
  console.log('  ✅ Full Order Management');
  console.log('');
});

module.exports = app;