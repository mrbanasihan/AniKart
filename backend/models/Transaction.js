const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  _id: String, // Transaction ID
  productId: String, // Product ID
  quantity: Number, // Product Quantity
  status: Number, // 0=Pending, 1=Completed, 2=Cancelled
  email: String, // User email
  date: Date, // Transaction date
  time: String, // Transaction time
}, {
  collection: 'transactions' // Name of the MongoDB collection
});

module.exports = mongoose.model('Transaction', transactionSchema); // Export the model
