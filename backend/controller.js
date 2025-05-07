const User = require('./models/User');
const Product = require('./models/Product');
const Transaction = require('./models/Transaction');
const Cart = require('./models/Cart');
const bcrypt = require('bcryptjs'); // hide password
const jwt = require('jsonwebtoken'); // token that follows the user
const mongoose = require('mongoose'); // schema and to connect in mongodb
// const cors = require('cors')
// const bodyParser = require('body-parser') // parse data into json

const SECRET_KEY = 'secretkey'

// Signup controller
exports.signup = async (req, res) => {
  try {
    const { firstName, middleName, lastName, email, password , userType } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); // Hash the password
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create and save new user 
    const newUser = new User({
      firstName,
      middleName,
      lastName,
      email,
      password: hashedPassword, 
      userType: userType || 'customer', // Default to 'customer' if not provided
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Signup failed' });
  }
};

// Login controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: 'Invalid email' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password); // Compare hashed password

    if (!isPasswordValid) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    const token = jwt.sign({ userId: user._id }, SECRET_KEY, {expiresIn: '1hr'}); 

    res.status(200).json({ message: 'Login successful', userId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
};

// Dummy: Get all users
exports.findAll = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users); // BAKIT JSON?
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
};

// Dummy: Get all products and transactions
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Dummy: Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
};

// Dummy: add a transaction
exports.addTransaction = async (req, res) => {
  try {
    const { productId, quantity, status, email } = req.body;
    const transaction = new Transaction({
      _id: new mongoose.Types.ObjectId().toString(), // Generate a new ObjectId
      productId,
      quantity,
      status,
      email,
      date: new Date(),
      time: new Date().toLocaleTimeString(),
    });
    await transaction.save();
    res.status(201).json({ message: 'Transaction added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add transaction' });
  }
};

// Dummy: Get all transactions by user
exports.getTransactionsByUser = async (req, res) => {
  try {
    const { email } = req.params;
    const transactions = await Transaction.find({ email });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
};

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({ userType: 'customer' }); // Fetch customers with userType 'customer'
    res.status(200).json(customers); // Return the customers as JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
};

// Add a product
exports.addProduct = async (req, res) => {
  try {
    const { name, description, type, price, quantity } = req.body;
    const product = new Product({
      _id: new mongoose.Types.ObjectId().toString(), // Generate a new ObjectId
      name,
      description,
      type,
      price,
      quantity,
    });
    await product.save();
    res.status(201).json({ message: 'Product added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add product' });
  }
};


/// CART MANAGEMENT ///

// Get all items in a user's cart
exports.getCartItems = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    if (!cart) return res.status(200).json({ items: [], totalPrice: 0 });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Add item to cart
exports.addItemToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  try {
    let cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      cart = new Cart({ userId: req.userId, items: [] });
    }

    const existingItem = cart.items.find(item => item.productId.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    // Update total price
    const totalPrice = await cart.items.reduce(async (accPromise, item) => {
      const acc = await accPromise;
      const product = await Product.findById(item.productId);
      return acc + (product.price * item.quantity);
    }, Promise.resolve(0));

    cart.totalPrice = totalPrice;

    await cart.save();
    res.status(200).json({ message: 'Item added to cart', cart });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
};

// Delete item from cart
exports.deleteItemFromCart = async (req, res) => {
  const { productId } = req.body;
  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.userId },
      { $pull: { items: { productId } } },
      { new: true }
    ).populate('items.productId');

    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    // Recalculate total price
    cart.totalPrice = cart.items.reduce((sum, item) => {
      return sum + (item.productId.price * item.quantity);
    }, 0);

    await cart.save();
    res.json({ message: 'Item deleted', cart });
  } catch (err) {
    res.status(500).json({ error: 'Error deleting item' });
  }
};

// Count total items
exports.countItemsInCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });
    const totalCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;
    res.json({ totalCount });
  } catch (err) {
    res.status(500).json({ error: 'Failed to count items' });
  }
};

// Get total price
exports.getTotalPrice = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    const totalPrice = cart?.items.reduce((sum, item) => sum + (item.productId.price * item.quantity), 0) || 0;
    res.json({ totalPrice });
  } catch (err) {
    res.status(500).json({ error: 'Failed to calculate total price' });
  }
};


