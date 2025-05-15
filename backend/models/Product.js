const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  _id: String, // Product ID
  name: {type: String, required: true}, // Product Name
  description: String, // Product Description
  type: {type: Number, required: true}, // 1 = Crop, 2 = Poultry
  price: {type: Number, required: true}, // Product Price
  quantity: {type: Number, required: true}, // Product Quantity
  image: String
}, {
  collection: 'products' // Name of the MongoDB collection
});

module.exports = mongoose.model('Product', productSchema);
