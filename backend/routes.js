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

module.exports = (app) => {

  // CORS headers
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD,OPTIONS,POST,PUT,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers');
    express.json();
    next();
  });

  // Auth Routes
  app.post('/signup', controller.signup);
  app.post('/login', controller.login);

  // Product Routes
  // Supports ?sort=<name|type|price|quantity>&order=<asc|desc>
  app.get('/products', controller.getAllProducts); // Get all products
  app.post('/products', controller.addProduct); // Add a product
  app.put('/products/:id', controller.updateProduct); // Update a product
  app.delete('/products/:id', controller.deleteProduct); // ! Delete a product

  // Transaction Routes
  app.post('/transactions', addTransaction);          // Add new transaction
  app.put('//transactions/status', updateTransactionStatus); // ! Update transaction status (e.g. to 1)
  app.post('/transactions/cancel', cancelTransaction); // Cancel transaction (soft cancel, status=2)
  app.delete('/transactions/:orderId', cancelOrder); // ! cancel order
  app.get('/customer-orders/:userId', getCustomerOrder);
  app.get('/pending-transactions', getPendingTransactions);
  app.put('/transactions/:transactionId/update', updateTransactionStatus); // ! update

  // ! Admin Order Fulfillment Routes
  app.get('/transactions/:email', controller.getTransactionsByUser);

  // Admin Order Fulfillment Routes
  app.get('/transactions', controller.getAllTransactions);

  // Add the route to get all customers
  app.get('/find-all', controller.findAll);
  app.get('/customers', controller.getAllCustomers);
  app.delete('/delete/:id', controller.deleteUser);
  app.post('/add-admin', controller.addAdmin);

  app.get('/list-cartItems', controller.getCartItems);
  app.post('/add-item', controller.addItemToCart);
  app.delete('/delete-item', controller.deleteItemFromCart);
  app.get('/countall-items', controller.countItemsInCart);
  app.get('/total-price', controller.getTotalPrice);

  // Sales Report
  app.get('/sales', controller.salesSummary);
  app.get('/best-selling', controller.getBestSelling);
  app.get('/sales/weekly', controller.getWeeklySales);
  app.get('/sales/monthly', controller.getMonthlySales);
  app.get('/sales/annual', controller.getAnnualSales);


  app.post('/create-fixed-admin', controller.createFixedAdmin);
};