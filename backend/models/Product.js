const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  _id: String, 
  name: String, 
  description: String, 
  type: Number, // 1 = Crop, 2 = Poultry
  quantity: Number,
}, {
  collection: 'products' // Name of the MongoDB collection
});

module.exports = mongoose.model('Product', productSchema);
