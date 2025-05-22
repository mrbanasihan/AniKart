import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './pages/ErrorPage.tsx';
import Login from './pages/Login.tsx';
import Signup from './pages/Signup.tsx';
import './index.css'
import Shop from './pages/Shop.tsx';
// import Order from './pages/Orders.tsx'; --> change into CustomerOrder
import AccountManagement from './pages/adminPages/AccountManagement.tsx';
import ProductsPage from './pages/adminPages/ProductsPage.tsx';
import AdminOrdersPage from './pages/adminPages/AdminOrdersPage.tsx';
import CheckoutPage from './pages/Checkout.tsx';
import SalesPage from './pages/adminPages/SalesPage.tsx';
import CustomerOrders from './pages/components/CustomerOrders.tsx';
import { AuthProvider, ProtectedLayout } from './ProtectedRoutes.tsx';

// Import necessary modules and components from React and React Router DOM
const router = createBrowserRouter([
  { path: '/', element: <App />, errorElement: <ErrorPage/>},
  { path: '/signin', element: <Login /> },
  { path: '/signup', element: <Signup />},
  {
    element: <ProtectedLayout />,
    children: [
      { path: '/shop', element: <Shop /> },
      { path: '/my-orders', element: <CustomerOrders /> },
      { path: '/checkout', element: <CheckoutPage /> },
      { path: '/accounts', element: <AccountManagement /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '/orders', element: <AdminOrdersPage /> },
      { path: '/sales', element: <SalesPage /> },
    ],
  },
]);

// This is the entry point of the application
const rootElement = document.getElementById('root'); //
if (rootElement) { // Check if the root element exists
  // If it exists, create a root and render the application inside it
  createRoot(rootElement).render(
    <StrictMode>
      <AuthProvider>
        <RouterProvider router={router} /> 
      </AuthProvider>
    </StrictMode>,
  );
} else { 
  // If the root element does not exist, create a new div and render the ErrorPage component inside it
  createRoot(document.createElement('div')).render(
    <StrictMode>
      <ErrorPage />
    </StrictMode>,
  );
}