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

/// PRODUCT MANAGEMENT ///

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Add a product
exports.addProduct = async (req, res) => {
  try {
    const { name, description, type, price, quantity } = req.body;

    const existingProduct = await Product.findOne({ name });

    if (existingProduct) {
      const newQuantity = existingProduct.quantity + quantity
      await Product.updateOne({name}, {
      $set: {quantity: newQuantity} 
      })
      res.status(200).json({ message: 'Product quantity updated successfully instead of adding a new one' });
    } else {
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
    }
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
    const product = await Product.deleteOne({ _id: id });

    if (product.deletedCount === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete product'});
  }
}

/// CART MANAGEMENT ///

// Get all items in a user's cart
exports.getCartItems = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    if (!cart) return res.status(200).json({ items: [], totalPrice: 0 });

    res.status(200).json(cart);
  } catch (err) {
    console.error('Error fetching cart items:', err);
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

    // Recalculate total price
    let totalPrice = 0;
    for (const item of cart.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        totalPrice += product.price * item.quantity;
      }
    }

    cart.totalPrice = totalPrice;
    await cart.save();

    res.status(200).json({ message: 'Item added to cart', cart });
  } catch (err) {
    console.error('Error adding item to cart:', err);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
};

// Delete item from cart
exports.deleteItemFromCart = async (req, res) => {
  const { productId } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);

    // Recalculate total price
    let totalPrice = 0;
    for (const item of cart.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        totalPrice += product.price * item.quantity;
      }
    }

    cart.totalPrice = totalPrice;
    await cart.save();

    res.status(200).json({ message: 'Item deleted', cart });
  } catch (err) {
    console.error('Error deleting item from cart:', err);
    res.status(500).json({ error: 'Error deleting item' });
  }
};

// Count total items in the cart
exports.countItemsInCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });
    const totalCount = cart ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0;

    res.status(200).json({ totalCount });
  } catch (err) {
    console.error('Error counting cart items:', err);
    res.status(500).json({ error: 'Failed to count items' });
  }
};

// Get total price of cart
exports.getTotalPrice = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    const totalPrice = cart
      ? cart.items.reduce((sum, item) => sum + (item.productId?.price || 0) * item.quantity, 0)
      : 0;

    res.status(200).json({ totalPrice });
  } catch (err) {
    console.error('Error calculating total price:', err);
    res.status(500).json({ error: 'Failed to calculate total price' });
  }
};

/// ADMIN ORDER FULFILLMENT ///

// Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
};

/// Sales Report ///

exports.filterSales = async (req, res) => {
  try { 
    const now = new Date();
    let date;

    const period = req.body.period;

    switch(period) {
      case 'weekly':
        date = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'monthly':
        date = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'annual':
        date = new Date(now.getFullYear(), 0, 1);
        break;
    }

    let transactions;

    if(period == 'weekly' || period == 'monthly' || period == 'annual') {
      transactions = await Transaction.find({date: { $gte: date}}).populate('productId');
    } else {
      transactions = await Transaction.find().populate('productId');
    }


    const salesSummary = {};
    let totalIncome = 0;

    transactions.forEach(transaction => {
      const product = transaction.productId;
      const income = product.price * transaction.quantity;

      if (!salesSummary[product._id]) {
        salesSummary[product._id] = {
          name: product.name,
          type: product.type,
          price: product.price,
          totalSold: transaction.quantity,
          totalProductIncome: income,
        };
      } else {
        salesSummary[product._id].totalSold += transaction.quantity;
        salesSummary[product._id].totalProductIncome += income;
      }

      totalIncome += income;
    });

    res.json({
      products: salesSummary,
      Total: totalIncome
    });

  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
}

