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
import { AdminProtected, AuthProvider, CustomerProtected, PublicRoute } from './ProtectedRoutes.tsx';
import Orders from './pages/Orders.tsx';

// Import necessary modules and components from React and React Router DOM
const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: '/', element: <App />, errorElement: <ErrorPage/>},
      { path: '/signin', element: <Login /> },
      { path: '/signup', element: <Signup /> },
    ],
  },
  {
    element: <AdminProtected />,
    children: [
      { path: '/products', element: <ProductsPage /> },
      { path: '/accounts', element: <AccountManagement /> },
      { path: '/orders', element: <AdminOrdersPage /> },
      { path: '/sales', element: <SalesPage /> },
    ],
  },
  {
    element: <CustomerProtected />,
    children: [
      { path: '/shop', element: <Shop /> },
      { path: '/my-orders', element: <Orders /> },
      { path: '/checkout', element: <CheckoutPage /> },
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