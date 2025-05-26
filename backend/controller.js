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

    const token = jwt.sign({ userId: newUser._id }, SECRET_KEY, { expiresIn: '1hr' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      userId: newUser._id,
      email: newUser.email,
      userType: newUser.userType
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
      message: 'Login successful', token, user: {
        userId: user._id,
        email: user.email,
        userType: user.userType
      }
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


// Dummy: Get all transactions by user
exports.getTransactionsByUser = async (req, res) => {
    try {
        const { email } = req.params;
        // Populate productId to get product details
        const transactions = await Transaction.find({ email }).populate('products.productId');

        if (!transactions.length) {
            return res.status(200).json([]); 
        }

        // Map transactions to include product name and price in each product
        const transactionsWithProductDetails = transactions.map(transaction => ({
            ...transaction.toObject(),
            products: transaction.products.map(product => ({
                productId: product.productId?._id || product.productId,
                name: product.productId?.name || 'Unnamed Product',
                price: product.productId?.price || 0,
                quantity: product.quantity,
                totalPrice: (product.productId?.price || 0) * product.quantity,
                imageUrl: product.productId?.image || '',
            }))
        }));

        res.json(transactionsWithProductDetails);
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

exports.suspendUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { isSuspended: !user.isSuspended },
      { new: true } 
    );

    res.status(200).json({ message: 'User suspended successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to suspend user' });
  }
}

/// PRODUCT MANAGEMENT ///

// Get all products (with sorting)
exports.getAllProducts = async (req, res) => {
  // Read sort field and order from query params
  const { sort = 'name', order = 'asc', type } = req.query;
  // Build Mongoose sort object
  const sortOptions = {};
  const orderVal = order === 'asc' ? 1 : -1;
  // Only allow sorting by these fields
  if (['name', 'type', 'price', 'quantity'].includes(sort)) {
    sortOptions[sort] = orderVal;
  } else {
    sortOptions['name'] = 1;
  }

  // Build filter
  const filter = {};
  if (type && (type === '1' || type === '2')) {
    filter.type = Number(type);
  }

  try {
    const products = await Product.find(filter).sort(sortOptions);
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
       // Populate productId to get product details
       const transactions = await Transaction.find().populate('products.productId');
       if (!transactions.length) {
           return res.status(200).json([]);
       }
       // Map transactions to include product name, price, and image in each product
       const transactionsWithProductDetails = transactions.map(transaction => ({
           ...transaction.toObject(),
           products: transaction.products.map(product => ({
               productId: product.productId?._id || product.productId,
               name: product.productId?.name || 'Unknown Product',
               price: product.productId?.price || 0,
               quantity: product.quantity,
               totalPrice: (product.productId?.price || 0) * product.quantity,
               imageUrl: product.productId?.image || '',
           }))
       }));
       res.status(200).json(transactionsWithProductDetails);
   } catch (err) {
       console.error("Error fetching transactions:", err);
       res.status(500).json({ error: "Failed to fetch transactions" });
   }
};



/// Sales Report ///

exports.salesSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ status: 1 }).populate('products.productId'); // populate inside products array

    const salesSummary = {};
    let totalIncome = 0;

    transactions.forEach(transaction => {
      transaction.products.forEach(item => {
        const product = item.productId; // populated product document
        if (!product) return; // safety check

        const income = product.price * item.quantity;

        if (!salesSummary[product._id]) {
          salesSummary[product._id] = {
            name: product.name,
            type: product.type,
            price: product.price,
            totalSold: item.quantity,
            totalProductIncome: income,
          };
        } else {
          salesSummary[product._id].totalSold += item.quantity;
          salesSummary[product._id].totalProductIncome += income;
        }

        totalIncome += income;
      });
    });

    res.json({
      products: salesSummary,
      Total: totalIncome,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getBestSelling = async (req, res) => {
  try {
    const transactions = await Transaction.find({ status: 1 }).populate('products.productId');
    const productSales = {};

    transactions.forEach(transaction => {
      transaction.products.forEach(item => {
        if (!item.productId) return;
        const productId = item.productId._id.toString();
        if (!productSales[productId]) {
          productSales[productId] = {
            product: item.productId,
            totalSold: 0
          };
        }
        productSales[productId].totalSold += item.quantity;
      });
    });

    const bestSelling = Object.values(productSales).reduce((max, current) =>
      current.totalSold > max.totalSold ? current : max
    );

    res.json({
      name: bestSelling.product.name,
      type: bestSelling.type,
      price: bestSelling.product.price,
      totalSold: bestSelling.totalSold,
      totalProductIncome: bestSelling.product.price * bestSelling.totalSold
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


// Weekly Sales Report
exports.getWeeklySales = async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);

    const transactions = await Transaction.find({
      date: { $gte: startDate, $lte: endDate }, 
      status: 1
    }).populate('products.productId');

    // Initialize with all 7 days
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = Array(7).fill().map((_, index) => {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + index);
      return {
        date: date.toISOString().split('T')[0],
        day: daysOfWeek[date.getDay()],
        sales: 0,
        transactions: 0,
        productsSold: 0
      };
    });

    transactions.forEach(transaction => {
      // Convert transaction date to Date object
      const transactionDate = new Date(transaction.date);
      // Calculate the index (0 to 6) representing how many days have passed since startDate
      const dayIndex = Math.floor((transactionDate - startDate) / (1000 * 60 * 60 * 24));
      
      // Transactions within 7-day only
      if (dayIndex >= 0 && dayIndex < 7) {
        weeklyData[dayIndex].transactions += 1;
        
        // Calculate product sales
        transaction.products.forEach(item => {
          if (item.productId) {
            const amount = item.productId.price * item.quantity;
            weeklyData[dayIndex].sales += amount;
            weeklyData[dayIndex].productsSold += item.quantity;
          }
        });
      }
    });

    res.status(200).json({
      success: true,
      data: weeklyData, // This is now guaranteed to be an array
      totalSales: weeklyData.reduce((sum, day) => sum + day.sales, 0),
      totalTransactions: weeklyData.reduce((sum, day) => sum + day.transactions, 0)
    });
  } catch (error) {
    console.error('Error fetching weekly sales:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weekly sales data',
      data: [] // Return empty array on error
    });
  }
};

// Monthly Sales Report
exports.getMonthlySales = async (req, res) => {
  try {
    // Calculate date range (current month)
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Get transactions for current month
    const transactions = await Transaction.find({
      date: { $gte: startDate, $lte: endDate },
      status: 1 
    }).populate('products.productId');

    // Group by week
    const weeklySales = {};
    const weeksInMonth = Math.ceil((endDate.getDate() + startDate.getDay()) / 7);
    
    // Initialize weekly data
    for (let week = 1; week <= weeksInMonth; week++) {
      weeklySales[week] = {
        week,
        sales: 0,
        transactions: 0,
        productsSold: 0
      };
    }

    transactions.forEach(transaction => {
      const transactionDate = new Date(transaction.date);
      const weekOfMonth = Math.ceil((transactionDate.getDate() + startDate.getDay()) / 7);
      
      weeklySales[weekOfMonth].transactions += 1;
      
      // Calculate product sales
      transaction.products.forEach(item => {
        if (item.productId) {
          const productTotal = item.productId.price * item.quantity;
          weeklySales[weekOfMonth].sales += productTotal;
          weeklySales[weekOfMonth].productsSold += item.quantity;
        }
      });
    });

    // Convert to array format
    const monthlyData = Object.values(weeklySales);

    res.status(200).json({
      success: true,
      data: monthlyData,
      totalSales: monthlyData.reduce((sum, week) => sum + week.sales, 0),
      totalTransactions: monthlyData.reduce((sum, week) => sum + week.transactions, 0)
    });
  } catch (error) {
    console.error('Error fetching monthly sales:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch monthly sales data'
    });
  }
};


// Annual Sales Report
exports.getAnnualSales = async (req, res) => {
  try {
    // Calculate date range (current year)
    const now = new Date();
    const startDate = new Date(now.getFullYear(), 0, 1); // Jan 1 of current year
    const endDate = new Date(now.getFullYear(), 11, 31); // Dec 31 of current year

    // Get transactions for current year
    const transactions = await Transaction.find({
      date: { $gte: startDate, $lte: endDate },
      status: 1 
    }).populate('products.productId');

    // Group by month
    const monthlySales = {};
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Initialize monthly data
    months.forEach((month, index) => {
      monthlySales[index] = {
        month,
        monthNumber: index + 1,
        sales: 0,
        transactions: 0,
        productsSold: 0
      };
    });

    transactions.forEach(transaction => {
      const transactionMonth = new Date(transaction.date).getMonth();
      
      monthlySales[transactionMonth].transactions += 1;
      
      // Calculate product sales
      transaction.products.forEach(item => {
        if (item.productId) {
          const productTotal = item.productId.price * item.quantity;
          monthlySales[transactionMonth].sales += productTotal;
          monthlySales[transactionMonth].productsSold += item.quantity;
        }
      });
    });

    // Convert to array format
    const annualData = Object.values(monthlySales);

    res.status(200).json({
      success: true,
      data: annualData,
      totalSales: annualData.reduce((sum, month) => sum + month.sales, 0),
      totalTransactions: annualData.reduce((sum, month) => sum + month.transactions, 0)
    });
  } catch (error) {
    console.error('Error fetching annual sales:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch annual sales data'
    });
  }
};

exports.getRecentTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .sort({ date: -1 }) // Sort by most recent
      .limit(10)
      .populate('products.productId');

    if (!transactions.length) {
      return res.status(200).json({
        success: true,
        message: "No transactions found",
        data: []
      });
    }

    const formatTransactions = transactions.map(transaction => {
      // Calculate total amount
      const totalAmount = transaction.products.reduce((sum, item) => {
        const price = item.productId?.price || item.price || 0;
        return sum + (price * item.quantity);
      }, 0);

      // Format date and time
      const transactionDate = new Date(transaction.date);
      const formattedDate = transactionDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      const formattedTime = transactionDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      return {
        _id: transaction._id,
        email: transaction.email || "No email",
        date: formattedDate,
        time: formattedTime,
        totalAmount: parseFloat(totalAmount.toFixed(2)), // Round to 2 decimal places
        status: transaction.status === 0 ? "Pending" : 
               transaction.status === 1 ? "Confirmed" : "Cancelled"
      };
    });

    res.status(200).json({
      success: true,
      data: formatTransactions
    });
  } catch (err) {
    console.error('Error fetching recent transactions:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch recent transactions'
    });
  }
};