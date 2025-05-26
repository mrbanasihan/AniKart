// routes.js
const controller = require('./controller');
const express = require('express');
const {
  addTransaction,
  updateTransactionStatus,
  cancelTransaction,
  cancelOrder,
  getCustomerOrder,
  getPendingTransactions,
} = require('./controllers/transactionController');
const { authenticateToken, checkAdmin, checkCustomer } = require('./auth');

module.exports = (app) => {

  // CORS headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    express.json();

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // Auth Routes
  app.post('/signup', controller.signup);
  app.post('/login', controller.login);

  // Product Routes
  // Supports ?sort=<name|type|price|quantity>&order=<asc|desc>
  app.get('/products', authenticateToken, controller.getAllProducts); // Get all products
  app.post('/products', authenticateToken, checkAdmin, controller.addProduct); // Add a product
  app.put('/products/:id', authenticateToken, checkAdmin, controller.updateProduct); // Update a product
  app.delete('/products/:id', authenticateToken, checkAdmin, controller.deleteProduct); // ! Delete a product

  // Transaction Routes
  app.post('/transactions', authenticateToken, addTransaction);          // Add new transaction
  app.put('/update-transaction-status/:id', authenticateToken, updateTransactionStatus); // Update transaction status (e.g. to 1)
  app.post('/transactions/cancel', authenticateToken, cancelTransaction); // Cancel transaction (soft cancel, status=2)
  app.delete('/cancel-order/:orderId', authenticateToken, cancelOrder);
  app.get('/customer-orders/:userId', authenticateToken, getCustomerOrder);
  app.get('/pending-transactions', authenticateToken, getPendingTransactions);

  // Admin Order Fulfillment Routes
  app.get('/transactions', authenticateToken, controller.getAllTransactions);

  // Customer Management
  app.get('/find-all', authenticateToken, checkAdmin, controller.findAll);
  app.get('/customers', authenticateToken, checkAdmin, controller.getAllCustomers);
  app.delete('/delete/:id', authenticateToken, checkAdmin, controller.deleteUser);
  app.post('/add-admin', authenticateToken, checkAdmin, controller.addAdmin);
  app.put('/suspend/:id', authenticateToken, checkAdmin, controller.suspendUser);

  app.get('/list-cartItems', authenticateToken, controller.getCartItems);
  app.post('/add-item', authenticateToken, controller.addItemToCart);
  app.delete('/delete-item', authenticateToken, controller.deleteItemFromCart);
  app.get('/countall-items', authenticateToken, controller.countItemsInCart);
  app.get('/total-price', authenticateToken, controller.getTotalPrice);

  // Sales Report
  app.get('/sales', authenticateToken, checkAdmin, controller.salesSummary);
  app.get('/best-selling', authenticateToken, checkAdmin, controller.getBestSelling);
  app.get('/sales/weekly', authenticateToken, checkAdmin, controller.getWeeklySales);
  app.get('/sales/monthly', authenticateToken, checkAdmin, controller.getMonthlySales);
  app.get('/sales/annual', authenticateToken, checkAdmin, controller.getAnnualSales);
  app.get('/sales/recent-transactions', authenticateToken, checkAdmin, controller.getRecentTransactions);

  app.post('/create-fixed-admin', authenticateToken, controller.createFixedAdmin);

  app.get('/transactions/:email', authenticateToken, controller.getTransactionsByUser);
};