import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom"




function PaymentSuccessPage() {

    const navigate = useNavigate()
    console.log("PaymentSuccessPage mounted");

    return<Card className="p-10">
        <CardHeader className="p-0">
         <CardTitle className="text-4xl">Payment succesfull</CardTitle>
        </CardHeader>
     
  <button  className=" mt-5" onClick={()=>navigate('/shop/account')}> View Orders </button>
      </Card>
}
export default PaymentSuccessPage