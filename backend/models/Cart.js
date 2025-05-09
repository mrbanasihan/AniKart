const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: String, // matches Product._id which is String
    ref: "Product",
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
}, {
  _id: false // we don't need individual _id fields for each cart item
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // matches User _id
    ref: "User",
    required: true,
    unique: true // only one cart per user
  },
  items: [cartItemSchema]
}, {
  collection: 'carts',
  timestamps: true
});

module.exports = mongoose.model('Cart', cartSchema);
