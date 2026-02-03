import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Button } from "../ui/button";
import UserCartItemsContent from "./Cart-Items-Content";
import { useNavigate } from "react-router-dom";




function UserCartWrapper ({cartItems,setOpenCartSheet}){
// console.log("Rendering cartItems:", cartItems);
 const navigate = useNavigate();

    
  const totalCartAmount = cartItems && cartItems.length > 0 ? cartItems.reduce((sum,currentItem)=>sum+(
    currentItem?.salePrice >0  ? currentItem?.salePrice :currentItem?.price
  )*currentItem?.quantity,0) :0
  
  
  return (
       <SheetContent className="sm:max-w-md p-5">
           <SheetHeader>
            <SheetTitle>Your Cart</SheetTitle>
            
           </SheetHeader>
           <div className="mt-1 space-y-4">
          {
            cartItems && cartItems.length > 0 ? 
            cartItems.map(item=> <UserCartItemsContent cartItem={item}/>) : null
          }
           </div>
           
           <div className="mt-8 space-y-4">
              <div className="flex justify-between">

               <span className="font-bold">Total Amount</span>
               <span className="font-bold">${totalCartAmount}</span>

              </div>
              

           </div>
              <Button onClick={()=>{
                navigate('/shop/checkout')
                setOpenCartSheet(false)
              }}className="w-full mt-9">Checkout</Button>
        </SheetContent>

        
    )
}
export default UserCartWrapper;