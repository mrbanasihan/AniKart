const Product = require('../models/Product');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');

// Add new transaction 
exports.addTransaction = async (req, res) => {
  try {
    const { products, status, date, time, userId, email } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (user.isSuspended) {
      return res.status(403).json({ 
        success: false, 
        message: 'Account suspended. Cannot perform transactions.' 
      });
    }

    // Fetch product details for each product in the transaction
    const productsWithDetails = await Promise.all(products.map(async (product) => {
      const prod = await Product.findById(product.productId).lean();
      return {
        productId: product.productId,
        name: product.name,
        type: prod?.type ?? 0,
        price: prod?.price ?? 0,
        quantity: product.quantity,
        totalPrice: product.quantity * (prod?.price ?? 0)
      };
    }));

    const newTransaction = new Transaction({
      _id: new mongoose.Types.ObjectId().toString(),
      products: productsWithDetails,
      status,
      date,
      time,
      userId,
      email
    });

    const result = await newTransaction.save();

    if (result._id) {
      await User.updateOne({ _id: userId }, { $push: { transactions: result._id } });

      for (const product of products) {
        await Product.updateOne(
          { _id: product.productId },
          { $inc: { quantity: -product.quantity } }
        );
      }

      return res.status(201).json({ success: true, message: 'Transaction added successfully' });
    } else {
      return res.status(500).json({ success: false, message: 'Failed to save transaction' });
    }
  } catch (err) {
    console.error('Error adding transaction:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
};
// ...existing code...

// Cancel Order 
exports.cancelOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        // Find the cancelled transaction
        const cancelledTransaction = await Transaction.findById(orderId);

        if (!cancelledTransaction) {
            return res.status(404).send({ success: false, message: 'Order not found' });
        }

        // Increment product quantities for all products in the cancelled transaction
        for (const product of cancelledTransaction.products) {
            await Product.findByIdAndUpdate(
                product.productId,
                { $inc: { quantity: product.quantity } } // Increment product quantity
            );
        }

        // Delete the cancelled order
        const deletedOrder = await Transaction.findByIdAndDelete(orderId);

        if (!deletedOrder) {
            return res.status(404).send({ success: false, message: 'Order not found' });
        }

        res.status(200).send({ success: true });
    } catch (error) {
        console.error('Error cancelling order:', error);
        res.status(500).send({ success: false, error: error.message });
    }
};

// Update transaction status
exports.updateTransactionStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        console.log(`Received update request for ID: ${id}`);
        console.log(`Updating to status: ${status}`);

        if (![0, 1, 2].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status value" });
        }

        const transaction = await Transaction.findById(id);
        if (!transaction) {
            console.log(`Transaction not found for ID: ${id}`);
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }

        // If status is being changed to declined (2), restore product quantities
        if (status === 2) {
            for (const product of transaction.products) {
                await Product.findByIdAndUpdate(
                    product.productId,
                    { $inc: { quantity: product.quantity } }
                );
            }
        }

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        console.log(`Updated transaction: ${JSON.stringify(updatedTransaction)}`);

        return res.status(200).json({ success: true, transaction: updatedTransaction });
    } catch (err) {
        console.error("Error updating transaction status:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};


// Cancel transaction
exports.cancelTransaction = async (req, res) => {
    try {
        const { transactionId } = req.body;

        const cancelledTransaction = await Transaction.findById(transactionId);

        if (!cancelledTransaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Increment product quantities for all products in the cancelled transaction
        for (const product of cancelledTransaction.products) {
            await Product.findByIdAndUpdate(
                product.productId,
                { $inc: { quantity: product.quantity } } // Correct field: quantity
            );
        }

        // Update transaction status to cancelled (status = 2)
        const updatedTransaction = await Transaction.findByIdAndUpdate(
            transactionId,
            { status: 2 },
            { new: true }
        );

        return res.status(200).json({ success: true, transaction: updatedTransaction });
    } catch (err) {
        console.error('Error cancelling transaction:', err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

exports.getCustomerOrder = async (req, res) => {
    try {
        const { userId } = req.params;

        const pendingOrders = await Transaction.find({ userId, status: 0 }).populate('products.productId');
        const confirmedOrders = await Transaction.find({ userId, status: 1 }).populate('products.productId');
        const canceledOrders = await Transaction.find({ userId, status: 2 }).populate('products.productId');

        res.status(200).send({
            success: true,
            pendingOrders,
            confirmedOrders,
            canceledOrders,
        });
    } catch (error) {
        console.error('Error fetching customer orders: ', error);
        res.status(500).send({ success: false, error: error.message });
    }
}

// get pending orders
exports.getPendingTransactions = async (req, res) => {
    try {
        const pendingTransactions = await Transaction.find({ status: 0 })
            .populate('userId', 'email')
            .populate('products.productId', 'productName');

        return res.status(200).json({
            success: true,
            transactions: pendingTransactions
        });    
    } catch (err) {
        console.error('Error fetching pending transactions: ', err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// Get best-selling product
exports.getBestSellingProduct = async (req, res) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { status: 1 } }, // Only include completed transactions
      { $unwind: "$products" },
      { $group: {
          _id: "$products.productId", // Group by product ID
          name: { $first: "$products.name" },
          totalSold: { $sum: "$products.quantity" },
          totalProductIncome: { $sum: "$products.totalPrice" }
      }},
      { $sort: { totalSold: -1 } },
      { $limit: 1 }
    ]);

    if (result.length > 0) {
      const bestSeller = result[0];
      return res.status(200).json({ success: true, bestSeller });
    } else {
      return res.status(404).json({ success: false, message: 'No best-selling product found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getSalesData = async (req, res) => {
  const { period } = req.params;
  const match = { status: 1 };
  let groupBy;
  let startDate;
  let endDate = new Date();

  switch (period) {
    case 'weekly':
      startDate = new Date();
      startDate.setDate(endDate.getDate() - 7);
      groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$date" } };
      break;
    case 'monthly':
      startDate = new Date();
      startDate.setMonth(endDate.getMonth() - 1);
      groupBy = { $week: "$date" };
      break;
    case 'annual':
      startDate = new Date();
      startDate.setFullYear(endDate.getFullYear() - 1);
      groupBy = { $month: "$date" };
      break;
    default:
      return res.status(400).json({ success: false, message: 'Invalid period' });
  }

  try {
    const result = await Transaction.aggregate([
      { $match: { ...match, date: { $gte: startDate, $lte: endDate } } },
      { $unwind: "$products" },
      { $group: {
          _id: {
            period: groupBy,
            transactionId: "$_id",
            productId: "$products.productId",
            name: "$products.name",
            quantity: "$products.quantity",
            price: "$products.price",
            email: "$email"
          },
          total: { $sum: "$products.totalPrice" }
        }
      },
      { $sort: { "_id.period": 1 } }
    ]);

    // Format for frontend
    const data = result.map(item => ({
      period: item._id.period,
      transactionId: item._id.transactionId,
      productId: item._id.productId,
      name: item._id.name,
      quantity: item._id.quantity,
      price: item._id.price,
      email: item._id.email,
      total: item.total
    }));

    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// Get daily sales
exports.getDailySales = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const sales = await Transaction.aggregate([
      { $match: { date: { $gte: today, $lt: tomorrow }, status: 1 } },
      { $unwind: "$products" },
      { $group: {
          _id: null,
          totalSales: { $sum: "$products.totalPrice" },
          totalTransactions: { $sum: 1 }
      }}
    ]);

    res.status(200).json({ success: true, totalSales: sales[0]?.totalSales || 0, totalTransactions: sales[0]?.totalTransactions || 0 });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};