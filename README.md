# AniKart
**Fresh from our farmers, delivered directly to your door.**

**Members:** <br/>
Banasihan, Maria Angela <br/>
Esquivel, Yzza Veah <br/>
Jamolod, Phea Marie <br/>
**Section:** C-4L <br/>

## Project Features
1. User Authentication <br/>
    a. Log In <br/>
       - Customers: Register with email on the sign-up page 
       - DA Administrators:  Already have an existing account <br/>
    b. Sign up <br/>
       - Accounts made are automatically customers <br/>
    c. Admin Credentials <br/>
       - email: admin.official@da.gov.ph
       - password: P@ssword123 <br/>
    d. Protected Routes <br/>
       - Routes differ depending on role <br/>
    e. Log out <br/>
2. Administrator <br/>
    a. Accounts (User Management) <br/>
       - View all registered users and the total number
       - Suspended user will not be able to make a transaction
       - Deleted user will be deleted from the database <br/>
    b. Product Catalog <br/>
       - View the list of products
       - CRUD operations for agricultural products
       - Dynamic sorting (name, type, price, quantity) <br/>
    c. Orders <br/>
       - View all order transactions (pending/completed/canceled)
       - Can approve or decline a transaction here <br/>
    d. Sales <br/>
       - View overall income, total number of transactions, and the best-selling product
       - Income per product
       - 10 recent transactions
       - Time-based filtering of sales report (weekly/monthly/annual) <br/>
3. Customer <br/>
    a. Shop <br/>
       - Filterable product listings
       - Dynamic sorting (name, type, price, quantity)
       - Can add to cart
       - Persistent shopping cart
       - Real-time quantity/price calculations <br/>
    b. Checkout <br/>
       - COD-only transactions
       - Confirming will result in adding the transaction <br/>
    c. Orders <br/>
       - Can cancel the order when the admin hasn't confirmed it yet
       - Can view previous transactions

## User Guidelines


## How to Run
1. clone the project to your local repository
2. go to the directory of the project and open two terminals, one for the backend and one for frontend. Go to the directory of backend and frontend.
3. type 'npm install' in both terminals
4. go to the backend terminal, type 'node index.js'
5. go to the frontend terminal, type 'npm run dev' 
6. open the link and use the website

## References
- https://www.geeksforgeeks.org/mongoose-populate-method/
- https://www.mongodb.com/docs/manual/reference/operator/query/gte/
- https://youtu.be/K2AoMJWNFT8?feature=shared
- https://youtu.be/mbsmsi7l3r4?si=TW34cHj5yx_kvltu
- https://youtu.be/bwRj1O30JWg?si=xzqJD8RZYPFJQN1t
- https://youtu.be/z5s28GAgB1M?si=2VFI2YyuJDA058nu
- https://youtu.be/nDGA3km5He4?si=jofHsSexvojLnppv
- https://www.youtube.com/watch?v=p7f4RM2wYmc&t=133s
- https://www.youtube.com/watch?v=Kh3xj-5nMqw
- https://www.youtube.com/watch?v=gRvsuEKmZuQ
- https://www.youtube.com/watch?v=4ZF_KZR3Ov4
