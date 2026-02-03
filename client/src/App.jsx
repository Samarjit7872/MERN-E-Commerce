import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./components/auth/Layout";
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

  // Check auth on first load
  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  // Load cart after user known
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
          {/* Root: redirect based on auth */}
        
        
          <Route
            path="/"
            element={
              isAuthenticated
                ? <Navigate to="/shop/home" replace />
                : <Navigate to="/auth/login" replace />
            }
          />

          {/* Auth routes:
              If already logged in, prevent seeing login/register and send to /shop/home */}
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

          {/* Protected admin */}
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

          {/* Protected shop */}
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








// import { Routes, Route , Navigate } from "react-router-dom";
// import AuthLayout from "./components/auth/Layout";
// import AuthLogin from "./store/pages/auth/Login";
// import AuthRegister from "./store/pages/auth/Register";
// import AdminDashboard from "./store/pages/admin-view/Dashboard";
// import AdminProducts from "./store/pages/admin-view/Products";
// import AdminFeatures from "./store/pages/admin-view/Features";
// import AdminOrders from "./store/pages/admin-view/Orders";
// import { ToastProvider } from "@/components/ui/use-toast";


// import AdminLayout from "./components/admin-view/Layout";
// import ShoppingLayout from "./components/shopping-view/Layout";
// import ShoppingHome from "./store/pages/shopping-view/Home";
// import ShoppingListing from "./store/pages/shopping-view/Listing";
// import ShoppingCheckout from "./store/pages/shopping-view/Checkout";
// import ShoppingAccount from "./store/pages/shopping-view/Account";
// import CheckAuth from "./components/common/Check-auth";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { checkAuth } from "./store/auth-slice";
// import PaypalReturnPage from "./store/pages/shopping-view/Paypal-return";
// import { fetchCartItems } from "@/store/shop/cart-slice";
// import PaymentSuccessPage from "./store/pages/shopping-view/Payment-success";
// import SearchProducts from "./store/pages/shopping-view/Search";






// function App() {
  

//   const {user,isAuthenticated,isLoading}= useSelector((state)=> state.auth)
//   const dispatch =useDispatch();


// // useEffect(() => {
// //     if (user?.id) {
// //       dispatch(fetchCartItems(user.id));
// //     }
// //   }, [dispatch, user?.id]);



//   useEffect(()=>{
//     dispatch (checkAuth())
//   },[dispatch])

//   if(isLoading) return <div>Loading...</div>
  
//   return (
//       <ToastProvider>
//    <div className="flex flex-col overflow-hidden  bg-white "> 

//     {/* <p className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text p-4">Sortify.com</p> */}

    
//   <Routes>
//   {/* Root: redirect based on auth */}
//   <Route
//     path="/"
//     element={
//       isAuthenticated
//         ? <Navigate to="/shop/home" replace />
//         : <Navigate to="/auth/login" replace />
//     }
//   />

//   {/* Auth routes: do NOT wrap with CheckAuth */}
//   <Route path="/auth" element={<AuthLayout />}>
//     <Route path="login" element={<AuthLogin />} />
//     <Route path="register" element={<AuthRegister />} />
//   </Route>

//   {/* Protected admin */}
//   <Route
//     path="/admin"
//     element={
//       <CheckAuth user={user} isAuthenticated={isAuthenticated}>
//         <AdminLayout />
//       </CheckAuth>
//     }
//   >
//     <Route path="dashboard" element={<AdminDashboard />} />
//     <Route path="products" element={<AdminProducts />} />
//     <Route path="features" element={<AdminFeatures />} />
//     <Route path="orders" element={<AdminOrders />} />
//   </Route>

//   {/* Protected shop */}
//   <Route
//     path="/shop"
//     element={
//       <CheckAuth user={user} isAuthenticated={isAuthenticated}>
//         <ShoppingLayout />
//       </CheckAuth>
//     }
//   >
//     <Route path="home" element={<ShoppingHome />} />
//     <Route path="listing" element={<ShoppingListing />} />
//     <Route path="checkout" element={<ShoppingCheckout />} />
//     <Route path="account" element={<ShoppingAccount />} />
//     <Route path="paypal-return" element={<PaypalReturnPage />} />
//     <Route path="payment-success" element={<PaymentSuccessPage />} />
//     <Route path="search" element={<SearchProducts />} />
//   </Route>
// </Routes>


   
   
   
   
//    </div>

// </ToastProvider>
//   )
// }

// export default App




//  <Routes>

//     <Route
//       path="/"
//       element={
//           <CheckAuth user={user} isAuthenticated={isAuthenticated}>
         
//         </CheckAuth>
//       }
//     />

//     <Route path="/" element={<Navigate to="/shop/home" replace />} />
//         <Route path="auth" element={
//           <CheckAuth user={user} isAuthenticated={isAuthenticated}>
//           <AuthLayout />
//         </CheckAuth>
//         }>
          
//           <Route path="login" element={<AuthLogin />} />
//           <Route path="register" element={<AuthRegister />} />
         
//         </Route>

//         <Route path="/admin" element={
          
//           <CheckAuth user={user} isAuthenticated={isAuthenticated}>
//           <AdminLayout/>
//         </CheckAuth>
//         }>
          
//            <Route path="dashboard" element={<AdminDashboard/>}/>
//            <Route path="products" element={<AdminProducts/>}/>
//            <Route path="features" element={<AdminFeatures/>}/>
//            <Route path="orders" element={<AdminOrders/>}/>
        
//         </Route>
      
//         <Route path="/shop" element={
          
//           <CheckAuth user={user} isAuthenticated={isAuthenticated}  >
//           <ShoppingLayout/>
//         </CheckAuth>
//         }>
//             <Route path="home" element={<ShoppingHome/>}/>
//             <Route path="listing" element={<ShoppingListing/>}/>
//             <Route path="checkout" element={<ShoppingCheckout/>}/>
//             <Route path="account" element={<ShoppingAccount/>}/>
//              <Route path="paypal-return" element={<PaypalReturnPage/>}/>
//              <Route path="payment-success" element={<PaymentSuccessPage/>}/>
//              <Route path="search" element={<SearchProducts/>}/>


//             {/* <Route path="*" element = {<NotFound/>}/> */}

//         </Route>

//       </Routes>


   