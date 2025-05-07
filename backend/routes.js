// uses the routes

const controller = require('./controller');

module.exports = (app) => {
  
  // CORS headers
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD,OPTIONS,POST,PUT,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers');
    next();
  });

  // Auth Routes
  app.post('/signup', controller.signup);
  app.post('/login', controller.login);

  app.get('/find-all', controller.findAll);

  // Add the route to get all products
  app.get('/products', controller.getAllProducts);
  
  // Add the route to get all transactions
  app.get('/transactions', controller.getAllTransactions);

  // Add the route to get all customers
  app.get('/customers', controller.getAllCustomers);

  // Route to add product
  app.post('/add-product', controller.addProduct);

  app.get('/list-cartItems', controller.getCartItems);
  app.post('/add-item', controller.addItemToCart);
  app.delete('/delete-item', controller.deleteItemFromCart);
  app.get('/countall-items', controller.countItemsInCart);
  app.get('/total-price', controller.getTotalPrice);
  

  // Route to edit product
  app.put('/edit-product/:id', controller.updateProduct);

  // Route to delete product
  app.delete('/delete-product/:id', controller.deleteProduct);
};

