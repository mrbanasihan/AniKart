const User = require('./models/User');
const Product = require('./models/Product');
const Transaction = require('./models/Transaction');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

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

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const { id, name, description, type, price, quantity } = req.body;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    } 
    product.name = name;
    product.description = description;
    product.type = type;
    product.price = price;
    product.quantity = quantity;
    await product.save();
    res.status(200).json({ message: 'Product updated successfully' });
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update product' });
  }
}

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.body;
    const product = Product.deleteOne({ _id: id });

    if (prduct.deletedCount === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete product'});
  }
}