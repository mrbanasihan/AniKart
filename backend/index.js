// index.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const jwt = require('jsonwebtoken');
const PORT = 5000;

// connect to express app
const app = express();
app.use(express.json()); 

const routes = require('./routes');

app.use(bodyParser.json());

// connect to MongoDB
const dbURI = "mongodb+srv://mrbanasihan:AesNGmbZ1bTvMBKY@cluster30.zjwqn8s.mongodb.net/farm-to-table?retryWrites=true&w=majority&appName=Cluster30"

mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`); // Server running message
    });
})
  .catch((err) => console.error('Server and/or MongoDB connection error:', err));

routes(app);
