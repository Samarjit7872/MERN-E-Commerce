import { deleteCartItem, updateCartQuantity } from "@/store/shop/cart-slice";
import { Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";






function UserCartItemsContent ({cartItem}){
    

    const {user} = useSelector((state)=>state.auth)
   const {cartItems} = useSelector((state)=>state.shopCart)
    const dispatch =useDispatch()
  const { toast } = useToast();
  const {productList} = useSelector((state)=>state.shopProducts)

   function handleUpdateQuantity(getCartItem,typeOfAction){

    if (typeOfAction== 'plus'){

         let getCartItems =cartItems.items || [];

       if (getCartItems.length) {
    
        const indexOfCurrentCartItem = getCartItems.findIndex(item=> item.productId === getCartItem?.productId)

   const getCurrentProductIndex = productList.findIndex(product=> product._id=== getCartItem?.productId)

   const getTotalStock = productList[getCurrentProductIndex].totalStock


    if (indexOfCurrentCartItem > -1) {
   
         const getQuantity = getCartItems[indexOfCurrentCartItem].quantity

         if (getQuantity + 1 > getTotalStock ) {
            toast({
                title : `Only ${getQuantity} quantity can be added for this item`,
                variant : 'destructive'
            })

            return ;
         }
        
    }
   
        }
    }

    dispatch(updateCartQuantity({userId:user?.id,
        productId:getCartItem?.productId,
        quantity : typeOfAction ==='plus' ?
        getCartItem?.quantity +1 : getCartItem.quantity -1
    })).then(data=>{
         if(data?.payload?.success){
              toast ({
                title : 'cart item is updated succesfully '
              })
         }
    })
       
    
   }
     
   function handleCartItemDelete(getCartItem){
    dispatch(deleteCartItem({userId: user?.id ,
        productId : getCartItem?.productId
    })).then(result => {
    if (result?.payload?.success) {
      toast({
        title: 'cart item is deleted successfully'
      });
    }
  });
}
    return (
        <div className="flex items-center space-x-4">
           <img 
           src={cartItem?.image}
           alt={cartItem?.title}
           className="w-20 h-20 rounded object-cover"
           />   

           <div className="flex-1">
            <h3 className="font-extrabold">{cartItem?.title}</h3>
            <div className="flex items-center gap-6 mt-1">
                <Button  className="h-8 w-8 rounded-full bg-gray-50 text-white hover:bg-gray-800"
                variant ="outline" 
                size="icon" 
                 disabled ={cartItem?.quantity===1}
                onClick={()=>handleUpdateQuantity(cartItem,'minus')}>
                <Minus className="w-4 h-4 "/>
                 {/* <span className="sr:only ml-11"> remove</span> */}
                </Button>

                <span className="font-semibold mx-2">{cartItem?.quantity}</span>
                
                <Button  className="h-8 w-8 rounded-full bg-gray-900 text-white "variant ="outline" size="icon" onClick={()=>handleUpdateQuantity(cartItem,'plus')}>
                <Plus className="w-4 h-4 "/>
                 {/* <span className="sr:only ml-11">Add</span> */}
                </Button>
            </div>
           </div> 
           <div className="flex flex-col items-end">
            <p className="font-semibold">
                ${((cartItem?.salePrice > 0 ? cartItem?.salePrice :cartItem?.price)*cartItem?.quantity).toFixed(2)}
            </p>

            <Trash onClick={()=>handleCartItemDelete(cartItem)} className="cursor-pointer mt-1 " size={20}/>
           </div> 
        </div>

        
    )
}
export default UserCartItemsContent;