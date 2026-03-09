const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost/ecommerce', { useNewUrlParser: true, useUnifiedTopology: true });

// User Schema
const userSchema = new mongoose.Schema({
  username: String,
  password: String, // Hashed
});
const User = mongoose.model('User', userSchema);

// Product Schema (for 100+ products)
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  imageUrl: String, // Store image URLs (upload to Cloudinary or AWS S3 later)
  description: String,
});
const Product = mongoose.model('Product', productSchema);

// Cart Schema (per user)
const cartSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: [{ productId: mongoose.Schema.Types.ObjectId, quantity: Number }],
});
const Cart = mongoose.model('Cart', cartSchema);

// Auth Routes
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = 'your-secret-key';

app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashed });
  await user.save();
  res.send({ message: 'User created' });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (user && await bcrypt.compare(password, user.password)) {
    const token = jwt.sign({ userId: user._id }, SECRET);
    res.send({ token });
  } else {
    res.status(401).send('Invalid credentials');
  }
});

// Product Routes
app.get('/products', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20; // Paginate for 100+ products
  const products = await Product.find().skip((page - 1) * limit).limit(limit);
  res.send(products);
});

// Cart Routes (Protected)
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).send('Unauthorized');
  }
};

app.get('/cart', authMiddleware, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
  res.send(cart || { items: [] });
});

app.post('/cart/add', authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.userId });
  if (!cart) cart = new Cart({ userId: req.userId, items: [] });
  const itemIndex = cart.items.findIndex(i => i.productId.toString() === productId);
  if (itemIndex > -1) cart.items[itemIndex].quantity += quantity;
  else cart.items.push({ productId, quantity });
  await cart.save();
  res.send(cart);
});

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));