
// ! Uses the similar concept from Exer 5: Servers

const needle = require('needle');

const loginData = {
  email: 'yae@gmail.com',        // Replace with EXACT email
  password: 'yae'             // Replace with EXACT password
};

needle.post(
  'http://localhost:5000/login',  // LOGIN FIRST
  loginData,
  { json: true },
  (err, res) => {
    if (err) return console.error('[X] Error occurred:', err);
    console.log('Status:', res.statusCode);
    console.log('Response:', res.body);
    if (res.statusCode === 200) {
      console.log('== Login success');

      // If login is SUCCESSFUL, get the userId from the response
      const userId = res.body.userId;

      // Add item to cart test
      const addItemData = {
        userId: userId,               // Use the userId from the login response
        productId: '68254a03660bc3d82d6028bc', // Replace with an actual product ID from the database
        quantity: 2                   // Set the quantity to be added
      };

      needle.post(
        'http://localhost:5000/add-item',  // ADD ITEMS
        addItemData,
        { json: true },
        (err, res) => {
          if (err) return console.error('[X] Error occurred:', err);
          console.log('Status:', res.statusCode);
          console.log('Response:', res.body);
          if (res.statusCode === 200) {
            console.log('== Item added to cart successfully');

            // GET CART ITEMS WITH TOTAL
            needle.get(
              `http://localhost:5000/get-cart-items?userId=${userId}`,
              { json: true },
              (err, res) => {
                if (err) return console.error('[X] Error occurred:', err);
                console.log('Status:', res.statusCode);
                console.log('Response:', res.body);
                if (res.statusCode === 200) {
                  console.log('== List of the items on your cart.');
                } else {
                  console.log('[X] Failed to fetch cart items');
                }
              }
            );

            // DELETE AN ITEM FROM THE CART
            const deleteItemData = {
              userId: userId,
              productId: '68254a03660bc3d82d6028bc', // Same productId used earlier
            };

            needle.post(
              'http://localhost:5000/delete-item',  // Replace with the correct URL for deleting items
              deleteItemData,
              { json: true },
              (err, res) => {
                if (err) return console.error('[X] Error occurred:', err);
                console.log('Status:', res.statusCode);
                console.log('Response:', res.body);
                if (res.statusCode === 200) {
                  console.log('== Item deleted from cart successfully');
                } else {
                  console.log('[X] Failed to delete item from cart');
                }
              }
            );
          } else {
            console.log('[X] Failed to add item to cart');
          }
        }
      );

    } else {
      console.log('[X] Login failed');
    }
  }
);


// ! If you want to test WITHOUT deleteing all cart items:

// needle-tests.js
// const needle = require('needle');

// const loginData = {
//   email: 'yae@gmail.com',        // Replace with EXACT value in DB
//   password: 'yae'             // Replace with EXACT value in DB
// };

// needle.post(
//   'http://localhost:5000/login',  // Replace with your backend URL if different
//   loginData,
//   { json: true },
//   (err, res) => {
//     if (err) return console.error('[X] Error occurred:', err);
//     console.log('Status:', res.statusCode);
//     console.log('Response:', res.body);
//     if (res.statusCode === 200) {
//       console.log('== Login success');

//       // Now that login is successful, get the userId from the response
//       const userId = res.body.userId;

//       // Add item to cart test
//       const addItemData = {
//         userId: userId,               // Use the userId from the login response
//         productId: '665a2029213e4e0c6a7d9a11', // Replace with an actual product ID from the database
//         quantity: 2                   // Set the quantity to be added
//       };

//       needle.post(
//         'http://localhost:5000/add-item',  // Replace with the correct URL for adding items
//         addItemData,
//         { json: true },
//         (err, res) => {
//           if (err) return console.error('[X] Error occurred:', err);
//           console.log('Status:', res.statusCode);
//           console.log('Response:', res.body);
//           if (res.statusCode === 200) {
//             console.log('== Item added to cart successfully');

//             // Get cart items and total
//             needle.get(
//               `http://localhost:5000/get-cart-items?userId=${userId}`,
//               { json: true },
//               (err, res) => {
//                 if (err) return console.error('[X] Error occurred:', err);
//                 console.log('Status:', res.statusCode);
//                 console.log('Response:', res.body);
//                 if (res.statusCode === 200) {
//                   console.log('== List of the items on your cart.');
//                 } else {
//                   console.log('[X] Failed to fetch cart items');
//                 }
//               }
//             );
//           } 
//         }
//       );

//     } else {
//       console.log('[X] Login failed');
//     }
//   }
// );