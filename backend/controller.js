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
    const { firstName, middleName, lastName, email, password, userType } = req.body;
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

    const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '1hr' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      userId: newUser._id,
      email: newUser.email,
      userType: newUser.userType,
    });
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

    const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '1hr' });

    res.status(200).json({
      message: 'Login successful', userId: user._id,
      email: user.email,
      userType: user.userType
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
};

// Dummy: Get all users
exports.findAll = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
};

// Dummy: add a transaction
// exports.addTransaction = async (req, res) => {
//   try {
//     const { productId, quantity, status, email } = req.body;
//     const transaction = new Transaction({
//       _id: new mongoose.Types.ObjectId().toString(), // Generate a new ObjectId
//       productId,
//       quantity,
//       status,
//       email,
//       date: new Date(),
//       time: new Date().toLocaleTimeString(),
//     });
//     await transaction.save();
//     res.status(201).json({ message: 'Transaction added successfully' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Failed to add transaction' });
//   }
// };


// Dummy: Get all transactions by user
exports.getTransactionsByUser = async (req, res) => {
    try {
        const { email } = req.params;
        const transactions = await Transaction.find({ email });

        if (!transactions.length) {
            return res.status(200).json([]); 
        }

        res.json(transactions);
    } catch (err) {
        console.error("Error fetching transactions:", err);
        res.status(500).json({ error: "Failed to fetch transactions" });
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

exports.addAdmin = async (req, res) => {
  try {
    const { firstName, middleName, lastName, email, password } = req.body;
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
      userType: "admin", // Default to 'customer' if not provided
    });

    await newUser.save();
    res.status(201).json({ message: 'Admin registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Adding failed' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await User.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
}

exports.createFixedAdmin = async (req, res) => {
    const adminUser   = {
        firstName: "Admin",
        lastName: "User ",
        email: "admin@gmail.com",
        password: "adminpass", // This should be hashed
        userType: "admin"
    };

    try {
        // Check if the admin user already exists
        const existingAdmin = await User.findOne({ email: adminUser .email });
        if (existingAdmin) {
            return res.status(200).json({ message: "Admin already exists." });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(adminUser .password, 10);
        const newAdmin = new User({
            ...adminUser ,
            password: hashedPassword
        });

        await newAdmin.save();
        res.status(201).json({ message: "Admin created successfully." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create admin' });
    }
};


/// PRODUCT MANAGEMENT ///

// Get all products (with sorting)
exports.getAllProducts = async (req, res) => {
  // Read sort field and order from query params
  const { sort = 'name', order = 'asc' } = req.query;
  // Build Mongoose sort object
  const sortOptions = {};
  const orderVal = order === 'asc' ? 1 : -1;
  // Only allow sorting by these fields
  if (['name', 'type', 'price', 'quantity'].includes(sort)) {
    sortOptions[sort] = orderVal;
  } else {
    sortOptions['name'] = 1;
  }

  try {
    const products = await Product.find().sort(sortOptions);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Add a product
exports.addProduct = async (req, res) => {
  try {
    const { name, description, type, price, quantity, image } = req.body;

    if (!name || price == null || quantity == null || type == null) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const existingProduct = await Product.findOne({ name });

    if (existingProduct) {
      res.status(500).json({ error: 'Product already exists.' });
    } else {
      const product = new Product({
        _id: new mongoose.Types.ObjectId().toString(), 
        name,
        description,
        type,
        price,
        quantity,
        image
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
    const { id } = req.params;
    const { name, description, type, price, quantity } = req.body;
    const product = await Product.findById({ _id: id });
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
    const { id } = req.params;
    const product = await Product.deleteOne({ _id: id });

    if (product.deletedCount === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
}

/// CART MANAGEMENT ///

// GET /get-cart-items
exports.getCartItems = async (req, res) => {
  const { userId } = req.query;  

  try {
    const cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    res.json({ items: cart.items, total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve cart items' });
  }
};

// POST /add-item
exports.addItemToCart = async (req, res) => {
  const { userId, productId, quantity, name, price } = req.body; // Destructure name and price

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      const newCart = new Cart({
        user: userId,
        items: [{
          product: product._id,
          name: name || product.name, 
          price: price || product.price, 
          quantity
        }]
      });
      await newCart.save();
      return res.status(201).json({ message: 'Cart created and item added' });
    }

    const existingItem = cart.items.find(item => item.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: product._id,
        name: name || product.name,
        price: price || product.price,
        quantity
      });
    }

    await cart.save();
    res.json({ message: 'Item added to cart' });
  } catch (err) {
    console.error('Error occurred:', err);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
};





// POST /delete-item
exports.deleteItemFromCart = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    cart.items.splice(itemIndex, 1); 

    await cart.save();
    res.json({ message: 'Item deleted from cart' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item from cart' });
  }
};


// GET /countall-items
exports.countItemsInCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.body.userId });
    if (!cart) return res.json({ count: 0 });

    const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Failed to count items in cart' });
  }
};


// GET /total-price
exports.getTotalPrice = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.body.userId });
    if (!cart) return res.json({ total: 0 });

    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0); // ! I just added this to check if working thru needle
    res.json({ total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to calculate total price' });
  }
};

/// ADMIN ORDER FULFILLMENT ///

// Get all transactions
exports.getAllTransactions = async (req, res) => {
   try {
       const transactions = await Transaction.find();
       res.status(200).json(transactions.length ? transactions : []); // ✅ Return [] if no data exists
   } catch (err) {
       console.error("Error fetching transactions:", err);
       res.status(500).json({ error: "Failed to fetch transactions" });
   }
};



exports.getSalesReport = async (req, res) => {
  try {
    // Aggregate sales data
    const salesData = await Transaction.aggregate([
      { $match: { status: 1 } },
      { $unwind: "$products" }, 
      {
        $group: {
          _id: "$products.productId", // Group by product ID
          totalQuantity: { $sum: "$products.quantity" },
          totalSales: { $sum: "$products.totalPrice" },
          productName: { $first: "$products.name" }, 
        },
      },
      { $sort: { totalSales: -1 } }, 
    ]);

    // Prepare the report
    const report = {
      totalSales: salesData.reduce((acc, item) => acc + item.totalSales, 0),
      totalQuantity: salesData.reduce((acc, item) => acc + item.totalQuantity, 0),
      bestSellingProduct: salesData[0] || null, 
      salesData, 
    };

    res.status(200).json(report);
  } catch (err) {
    console.error("Error generating sales report:", err);
    res.status(500).json({ error: "Failed to generate sales report" });
  }
};
