Alibaba Clone App - Complete Setup Guide
This is a fully functional e-commerce application built with React Native/Expo (frontend) and Node.js/Express (backend).
Features
User Features

User registration and login
Browse products by category
Search products
View detailed product information with images
Add products to cart
Checkout and place orders
View order history
Product reviews and ratings

Admin Features

Admin dashboard with analytics
User management (view and delete users)
Order management (view and update order status)
Product management (add, edit, delete products)
Platform statistics (users, products, orders, revenue)

Prerequisites
Backend Requirements

Node.js (v14 or higher)
MongoDB (local or cloud instance)
npm or yarn

Frontend Requirements

Node.js (v14 or higher)
Expo CLI
Android Studio or Xcode (for mobile testing)
npm or yarn

Installation Steps
1. Backend Setup
bashcd alibaba-backend

# Install dependencies
npm install

# Create .env file with your MongoDB URI and JWT secret
# Update the following in .env:
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=5000

# Start the server
npm run dev
The backend will run on http://localhost:5000
2. Frontend Setup
bashcd alibaba-frontend

# Install dependencies
npm install

# Update the backend URL in all files
# Replace "http://YOUR_BACKEND_URL" with your actual backend URL
# Files to update:
# - context/AuthContext.js
# - screens/HomeScreen.js
# - screens/ProductDetailScreen.js
# - screens/CartScreen.js
# - screens/AdminDashboardScreen.js
# - screens/AdminOrdersScreen.js
# - screens/AdminUsersScreen.js

# Start the app
npm start

# For Android
npm run android

# For iOS
npm run ios

# For web
npm run web
Default Test Credentials
Regular User

Email: user@example.com
Password: password123
Role: User

Admin User

Email: admin@example.com
Password: admin123
Role: Admin

API Endpoints
Authentication

POST /api/auth/register - Register a new user
POST /api/auth/login - Login user

Users

GET /api/users/profile - Get user profile
PUT /api/users/profile - Update user profile

Products

GET /api/products - Get all products
GET /api/products/:id - Get product details
POST /api/products - Create new product (authenticated)
PUT /api/products/:id - Update product (owner/admin)
DELETE /api/products/:id - Delete product (owner/admin)

Cart

GET /api/cart - Get user's cart
POST /api/cart/add - Add product to cart
PUT /api/cart/update/:productId - Update quantity
DELETE /api/cart/remove/:productId - Remove from cart

Orders

POST /api/orders - Create new order
GET /api/orders - Get user's orders
GET /api/orders/:id - Get order details

Admin Routes

GET /api/admin/dashboard - Get dashboard statistics
GET /api/admin/users - Get all users
GET /api/admin/orders - Get all orders
PUT /api/admin/orders/:id/status - Update order status
PUT /api/admin/products/:id/toggle - Toggle product active status
DELETE /api/admin/users/:id - Delete user

Project Structure
alibaba-backend/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env              # Environment variables
└── uploads/          # Product images (created on first upload)

alibaba-frontend/
├── App.js            # Main app file
├── package.json      # Dependencies
├── context/
│   └── AuthContext.js         # Authentication context
├── navigation/
│   └── AppNavigator.js        # Navigation setup
└── screens/
    ├── LoginScreen.js
    ├── RegisterScreen.js
    ├── HomeScreen.js
    ├── ProductDetailScreen.js
    ├── CartScreen.js
    ├── AdminDashboardScreen.js
    ├── AdminOrdersScreen.js
    └── AdminUsersScreen.js
Configuration
Backend Configuration
Update .env file:
PORT=5000
MONGO_URI=mongodb://localhost:27017/alibaba-clone
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
Frontend Configuration
Update backend URL in all context and screen files:
Replace http://YOUR_BACKEND_URL with your actual backend URL (e.g., http://192.168.1.100:5000)
Database Setup
MongoDB Connection
If using MongoDB locally:
bashmongod
If using MongoDB Atlas (Cloud):
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/alibaba-clone
File Upload Configuration
The backend uses multer for file uploads. Images are stored in the uploads/ directory.
To configure:

Create uploads/ directory in backend root
Update upload paths in server.js if needed
Make sure the server serves static files from uploads

Deployment
Backend Deployment (Heroku)

Create a Heroku account and install Heroku CLI
Push code to GitHub
Connect GitHub repo to Heroku
Add environment variables in Heroku settings
Deploy

Frontend Deployment (Expo)

Build for iOS/Android using Expo
Publish to Expo Go
Or build APK/IPA for app stores

bash# For Android APK
eas build --platform android

# For iOS IPA
eas build --platform ios
Troubleshooting
Backend Connection Issues

Ensure MongoDB is running
Check if backend server is started
Verify JWT_SECRET is set in .env

Frontend Connection Issues

Update backend URL correctly
Check network connectivity
Ensure both frontend and backend are running

Image Upload Issues

Ensure uploads/ directory exists
Check file permissions
Verify multer configuration

Testing the App
Test User Registration

Launch app
Go to Register screen
Fill in details
Select role (User or Admin)
Create account

Test User Login

Go to Login screen
Enter credentials
User/Admin interface will appear based on role

Test Shopping (User)

Login as regular user
Browse products
Search and filter
Add to cart
Checkout with address
Place order

Test Admin Panel

Login as admin
View dashboard statistics
Manage users (view/delete)
Manage orders (update status)
View all platform data

Security Notes
⚠️ For Production:

Change JWT_SECRET to a strong random string
Enable HTTPS
Use environment variables for sensitive data
Implement rate limiting
Add input validation and sanitization
Use CORS properly
Enable HTTPS for all API calls
Implement proper authentication middleware
Add password reset functionality
Implement email verification

Support & Documentation
For more information:

React Native: https://reactnative.dev
Expo: https://expo.dev
Express.js: https://expressjs.com
MongoDB: https://docs.mongodb.com

License
This project is for educational purposes. All assets and code can be modified as needed.

Last Updated: February 2026
Version: 1.0.0