import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./components/auth/layout";
import AuthLogin from "./store/pages/auth/Login";
import AuthRegister from "./store/pages/auth/Register";
import AdminDashboard from "./store/pages/admin-view/Dashboard";
import AdminProducts from "./store/pages/admin-view/Products";
import AdminFeatures from "./store/pages/admin-view/Features";
import AdminOrders from "./store/pages/admin-view/Orders";
import { ToastProvider } from "@/components/ui/use-toast";

import AdminLayout from "./components/admin-view/Layout";
import ShoppingLayout from "./components/shopping-view/Layout";
import ShoppingHome from "./store/pages/shopping-view/Home";
import ShoppingListing from "./store/pages/shopping-view/Listing";
import ShoppingCheckout from "./store/pages/shopping-view/Checkout";
import ShoppingAccount from "./store/pages/shopping-view/Account";
import CheckAuth from "./components/common/Check-auth";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./store/auth-slice";
import PaypalReturnPage from "./store/pages/shopping-view/Paypal-return";
import { fetchCartItems } from "@/store/shop/cart-slice";
import PaymentSuccessPage from "./store/pages/shopping-view/Payment-success";
import SearchProducts from "./store/pages/shopping-view/Search";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);
   console.log("App render auth:", { isAuthenticated, isLoading, user }); 
  const dispatch = useDispatch();


  useEffect(() => {
    const token =JSON.parse(sessionStorage.getItem('token'));
    dispatch(checkAuth(token));
  }, [dispatch]);

  
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCartItems(user.id));
    }
  }, [dispatch, user?.id]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <ToastProvider>
      <div className="flex flex-col overflow-hidden bg-white">
        <Routes>
      
        
        
          <Route
            path="/"
            element={
              isAuthenticated
                ? <Navigate to="/shop/home" replace />
                : <Navigate to="/auth/login" replace />
            }
          />

        
          <Route
            path="/auth"
            element={
              isAuthenticated
                ? <Navigate to="/shop/home" replace />
                : <AuthLayout />
            }
          >
            <Route path="login" element={<AuthLogin />} />
            <Route path="register" element={<AuthRegister />} />
          </Route>

        
          <Route
            path="/admin"
            element={
              <CheckAuth user={user} isAuthenticated={isAuthenticated}>
                <AdminLayout />
              </CheckAuth>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="features" element={<AdminFeatures />} />
            <Route path="orders" element={<AdminOrders />} />
          </Route>

          
          <Route
            path="/shop"
            element={
              <CheckAuth user={user} isAuthenticated={isAuthenticated}>
                <ShoppingLayout />
              </CheckAuth>
            }
          >
            <Route path="home" element={<ShoppingHome />} />
            <Route path="listing" element={<ShoppingListing />} />
            <Route path="checkout" element={<ShoppingCheckout />} />
            <Route path="account" element={<ShoppingAccount />} />
            <Route path="paypal-return" element={<PaypalReturnPage />} />
            <Route path="payment-success" element={<PaymentSuccessPage />} />
            
            <Route path="search" element={<SearchProducts />} />

           
          </Route>
        </Routes>
      </div>
    </ToastProvider>
  );
}

export default App;











   