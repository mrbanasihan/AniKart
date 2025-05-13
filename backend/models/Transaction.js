const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  products: [{ // Array of products 
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, // Product Id
    quantity: { type: Number, required: true } // Quantity of the product
  }],
  status: Number, 
  date: { type: Date, required: true, default: Date.now }, // Date of transaction
  time: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  email: { type: String, required: true }
});

module.exports = mongoose.model('Transaction', transactionSchema);