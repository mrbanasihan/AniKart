# AniKart
**Fresh from our farmers, delivered directly to your door.**

**Members:** <br/>
Banasihan, Maria Angela <br/>
Esquivel, Yzza Veah <br/>
Jamolod, Phea Marie <br/>
**Section:** C-4L <br/>


## Features

### 1. User Authentication
- **Log In**
  - Customers: Register with email on the sign-up page
  - DA Administrators: Already have an existing account
- **Sign Up**
  - All new accounts default to the customer role
- **Admin Credentials**
  - Email: `admin.official@da.gov.ph`
  - Password: `P@ssword123`
- **Protected Routes**
  - Role-based access control (admin/customer views)
- **Log Out**

### 2. Administrator

#### a. Accounts (User Management)
- View all registered users with total count
- **User Status Controls**:
  - Suspend users (blocks transactions)
  - Delete users (removes from database)

#### b. Product Catalog
- **Product Management**:
  - View complete product list
  - Create/Read/Update/Delete operations
- **Sorting**:
  - By name, type, price, or quantity
  - Ascending/descending order

#### c. Orders
- **Transaction Oversight**:
  - View all orders (pending/completed/canceled)
  - Approve/decline transactions

#### d. Sales Analytics
- **Dashboard Overview**:
  - Total income
  - Total number of transactions
  - Best-selling product
- **Detailed Reports**:
  - Income per product
  - 10 most recent transactions
  - Time-filtered reports (weekly/monthly/annual)

### 3. Customer 

#### a. Shop
- **Products**:
  - Filterable listings (type/price range)
  - Sortable display (name/price/quantity)
- **Cart Features**:
  - Persistent between sessions
  - Real-time price calculations

#### b. Checkout
- **Transaction Process**:
  - COD-only payment system
  - One-click order confirmation
  - Automatic cart clearance post-purchase

#### c. Orders
- **Order Management**:
  - Cancel unconfirmed orders
  - View the user's transactions
  - Status tracking (pending/completed/cancelled)


## Usage Guidelines

### For Customers

1. **Registration**
   - Sign up using your email address
   - No verification required - start shopping immediately

2. **Product Browsing**
   - Browse available agricultural products
   - Filter by:
     - Product type (Crops/Poultry)
     - Price range
     - Availability

3. **Shopping Cart**
   - Add items to your persistent cart
   - View real-time price calculations

4. **Checkout Process**
   - Cash-on-Delivery (COD) only payment method
   - Review order summary before confirmation

5. **Order Tracking**
   - View current order status in your dashboard
   - Check all your transactions (pending/completed/cancelled)
   - Cancel unconfirmed orders

### For DA Administrators

1. **Login**
   - Use pre-configured admin credentials:
     - Email: `admin.official@da.gov.ph`
     - Password: `P@ssword123`

2. **Product Management**
   - Add new agricultural products
   - Update inventory quantities
   - Modify product details (name, description, price)
   - Remove discontinued items

3. **Order Processing**
   - View all pending orders
   - Approve/decline transactions
   - Update order status (Pending → Completed/Cancelled)
   - Automatic inventory deduction on approval

4. **Sales Report**
   - Generate comprehensive sales reports:
     - Daily/Weekly/Monthly breakdowns
     - Check the best-selling product
     - Revenue of each product
     - Total sales


## How to Run

### Prerequisites
- Node.js 
- MongoDB Atlas account 

### Setup Instructions
1. **Clone the repository**:
   ```bash
   git clone https://github.com/CMSC-100-2S-AY2024-2025/project-jamolod-banasihan-esquivel.git
   cd project-jamolod-banasihan-esquivel
2. **Install dependencies**:
   - open 2 terminals:
     - cd backend && npm install
     - cd frontend && npm install
3. **Run the application**:
   - Go to the backend terminal, type 'node index.js'
   - Go to the frontend terminal, type 'npm run dev' 
4. **Open the link from the frontend terminal and use the website**


## Screenshots

### Authentication
| Page | Preview |
|------|---------|
| **Landing Page** | ![Landing Page](./screenshots/landingpage.png) |
| **User Registration** | ![Sign up Page](./screenshots/signup.png) |
| **Login** | ![Log in Page](./screenshots/login.png) |

### Customer View
#### Product Browsing
| View | Description |
|------|-------------|
| Shop Main Page | ![Shop](./screenshots/shop.png) |
| Total price | ![Shop](./screenshots/shop1.png) |

#### Order Management
| View | Description |
|------|-------------|
| Order Confirmation | ![Order Confirmation](./screenshots/orderconfirmation.png) |
| Successful Order | ![Successful Order](./screenshots/successfulordering.png) |
| Failed Order | ![Unsuccessful Order](./screenshots/unsuccessfulordering.png) |
| Pending Orders | ![User Orders](./screenshots/userOrders.png) |
| Completed and Cancelled Orders | ![User Orders](./screenshots/userOrders1.png) |

### Admin Dashboard
#### Product Management
| View | Description |
|------|-------------|
| Product Catalog | ![Product Catalog](./screenshots/productCatalog.png) |
| Add Product Form | ![Add Product](./screenshots/addProduct.png) |
| Edit Product | ![Edit Product](./screenshots/editProduct.png) |

#### User & Order Management
| View | Description |
|------|-------------|
| Order Transactions | ![Order Transactions](./screenshots/orderTransactions.png) |
| User Accounts | ![Account Management](./screenshots/accounts.png) |
| Admin Creation | ![Add Admin](./screenshots/addAdmin.png) |
| Suspended Users | ![Suspended Accounts](./screenshots/suspended.png) |

#### Sales Analytics
| View | Description |
|------|-------------|
| Sales Overview | ![Sales Dashboard](./screenshots/sales1.png) |
| Recent Transactions | ![Recent Transactions](./screenshots/recentTransactions.png) |
| Detailed Sales Report | ![Sales Analytics](./screenshots/sales2.png) |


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
