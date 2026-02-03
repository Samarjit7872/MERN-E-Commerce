


import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { capturePayment } from "@/store/shop/order-slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

function PaypalReturnPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const paymentId = params.get("paymentId");
  const payerId = params.get("PayerID");
  const navigate = useNavigate();

useEffect(() => {
  if (paymentId && payerId) {
    const orderId = JSON.parse(sessionStorage.getItem("currentOrderId"));
    console.log("capturing with:", { paymentId, payerId, orderId });

    dispatch(capturePayment({ paymentId, payerId, orderId })).then((res) => {
      console.log("capturePayment result:", res);
      console.log("capturePayment payload:", res?.payload);

      if (res?.payload?.success) {
        sessionStorage.removeItem("currentOrderId");
        navigate("/shop/payment-success");
      } else {
        console.error("capturePayment failed:", res?.payload);
      }
    });
  }
}, [paymentId, payerId, dispatch, navigate]);



  return (


<div className="h-screen w-screen flex items-center justify-center bg-gray-100">
  <Card className="w-72 rounded-xl shadow-md bg-white">
    <CardHeader className="flex flex-col items-center text-center gap-3 p-4">
      
      <div className="h-6 w-6 border-4 border-gray-300 border-t-gray-800 rounded-full animate-spin" />

      <CardTitle className="text-sm font-medium text-gray-800 whitespace-normal break-words">
        Processing payment...
      </CardTitle>

      <p className="text-xs text-gray-500 whitespace-normal break-words">
        Please wait
      </p>

    </CardHeader>
  </Card>
</div>



  
  );
}

export default PaypalReturnPage;










