const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true }, // First name is required
  middleName: { type: String }, // Middle name is optional
  lastName: { type: String, required: true }, // Last name is required
  email: { type: String, required: true, unique: true }, // Email is required and must be unique
  password: { type: String, required: true }, // Password is required
  userType: { type: String, default: 'customer' }, // User type defaults to 'customer'
  transactions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }],  //ref to transaction made
  isSuspended: { type: Boolean, default: false},
}, {
  collection: 'users' // force the collection name to 'users'
});

const User = mongoose.model('User', userSchema); // Create the User model using the schema

module.exports = User; // To use the mongoose or User schema in the project