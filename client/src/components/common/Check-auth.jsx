


import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  // Allow PayPal callback + success pages without blocking
  const paypalAllowed =
    location.pathname.startsWith("/shop/paypal-return") ||
    location.pathname.startsWith("/shop/payment-success");

  if (!isAuthenticated && !paypalAllowed) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (user?.role !== "admin" && location.pathname.startsWith("/admin")) {
    return <Navigate to="/unauth-page" replace />;
  }

  if (user?.role === "admin" && location.pathname.startsWith("/shop")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
}

export default CheckAuth;


