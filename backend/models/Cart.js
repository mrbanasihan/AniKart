const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      quantity: { type: Number, required: true },
    }
  ],
  totalPrice: { type: Number, default: 0 },
}, {
  collection: 'carts'
});

module.exports = mongoose.model('Cart', cartSchema);


// const cartSchema = new mongoose.Schema({
//     _id: String, // Cart ID (could be generated or assigned manually)
//     userId: String, // User ID
//     items: [
//       {
//         productId: String, // Product ID
//         quantity: Number, // Product Quantity
//       }
//     ],
//     totalPrice: Number, // Total price of the cart
//   }, {
//     collection: 'carts' // Name of the MongoDB collection
//   });
  
//   module.exports = mongoose.model('Cart', cartSchema); // Export the model
  
  