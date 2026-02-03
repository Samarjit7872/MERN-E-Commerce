import { Label } from "@radix-ui/react-dropdown-menu"
import { DialogContent} from "@radix-ui/react-dialog"
import { Separator } from "../ui/separator"; 
import { useSelector } from "react-redux";
import { Badge } from "../ui/badge";





function ShoppingOrderDetailsView({orderDetails}) {
    
   const {user}=useSelector(state => state.auth)
    
    return (
             <DialogContent className="sm:max-w-[600px]">
      <div className="grid gap-6">

         <div className="grid gap-2">
              <div className="flex items-center mt-6 justify-between">
                 <p className="font-medium"> Order Id </p>
                 <Label>{orderDetails?._id}</Label>

              </div>

              <div className="flex items-center mt-2 justify-between">
                 <p className="font-medium"> Order Date </p>
                <Label>
                  {orderDetails?.orderDate
                    ? orderDetails.orderDate.split("T")[0]
                    : ""}
                </Label>


              </div>

              <div className="flex items-center mt-2 justify-between">
                 <p className="font-medium"> Order Status</p>
                 <Label>
                   <Badge className={`py-1 px-3 ${
                    orderDetails?.orderStatus === "confirmed" 
                   ? "bg-green-500" 
                   : orderDetails?.orderStatus === "rejected" 
                   ? "bg-red-600"
                   : "bg-black" 
                   }`}>
                             
                            
                             {orderDetails?.orderstatus}
                        </Badge>

                 </Label>

              </div>

              <div className="flex items-center mt-6 justify-between">
                 <p className="font-medium"> Order Price </p>
                 <Label>${orderDetails?.totalAmount}</Label>

              </div>
              <div className="flex items-center mt-6 justify-between">
                 <p className="font-medium"> Pyament Method </p>
                 <Label>{orderDetails?.paymentMethod}</Label>

              </div>
              <div className="flex items-center mt-6 justify-between">
                 <p className="font-medium">Payment Status </p>
                 <Label>{orderDetails?.paymentStatus}</Label>

              </div>

         </div>
     <Separator/>
     <div className="grid gap-4">
        <diV className="grid gap-2">
            <div className="font-medium">Order Details</div>
            <ul className="grid gap-3 ">
            {
               orderDetails?.cartItems&& orderDetails?.cartItems.length>0 ? 
               orderDetails?.cartItems.map(item=> 
               <li className="flex items-center justify-between">
                    <span> Title : {item.title}</span>
                    <span> Quantity : {item.quantity}</span>
                    <span> Price : {item.price}</span>
                </li>
                ) : null
            }
                <li className="flex items-center justify-between">
                    <span>Product One</span>
                    <span>$100</span>
                </li>


            </ul>
        </diV>
     </div>
     <div className="grid gap-4">
      <div className="grid gap-2 ">
         <div className="font-medium "> Shipping Info </div>
         <div className="grid gap-0.5 text-muted-forground">
            <span>{user.userName}</span>
            <span>{orderDetails?.addressInfo?.address}</span>
            <span>{orderDetails?.addressInfo?.city}</span>
            <span>{orderDetails?.addressInfo?.pincode}</span>
            <span>{orderDetails?.addressInfo?.phone}</span>
            <span>{orderDetails?.addressInfo?.notes}</span>
         </div>
      </div>
      </div>
      
</div>

    </DialogContent>
    )
    
}
export default ShoppingOrderDetailsView