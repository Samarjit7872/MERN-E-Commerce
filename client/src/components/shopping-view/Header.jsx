import { Sheet, } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {Avatar,} from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { SheetContent, SheetTrigger } from "../ui/sheet"
import { Button } from "../ui/button"
import { useDispatch, useSelector } from "react-redux"
import { shoppingViewHeaderMenuItems } from "@/config"
import { LogOut, HousePlug, Menu, UserCog, ShoppingCart  } from "lucide-react"
import { logoutUser, resetTokenAndCredentials } from "@/store/auth-slice"
import UserCartWrapper from "./Cart-wrapper";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Label } from "@radix-ui/react-label";

function MenuItems(){
    
const navigate =useNavigate()
const location =useLocation();
const [searchParams,setSearchParams]= useSearchParams()


  function handleNavigate(getCurrentMenuItem){
    sessionStorage.removeItem('filters')
    const currentFilter = getCurrentMenuItem.id !=='home' && getCurrentMenuItem.id !=='products'&& getCurrentMenuItem.id !=='search' ?
    {
      category : [getCurrentMenuItem.id]
    } : null 
    sessionStorage.setItem('filters' ,JSON.stringify(currentFilter))
    
    location.pathname.includes('listing') && currentFilter !== null  ? setSearchParams(new URLSearchParams(`?category=&{getCurrentMenuItem.id}`)) :
    navigate(getCurrentMenuItem.path)
  }
   
    return <nav className="flex flex-col mb-3 lg:mb-0 cursor-pointer lg:items-center gap-12 lg:flex-row ">
    {
        shoppingViewHeaderMenuItems.map(menuItem => 
        <Label onClick={()=>handleNavigate(menuItem)}
        className="text-sm font-medium" 
        key={menuItem.id} 
       
        >{menuItem.label}

        </Label>)
    }

    </nav>
}

function HeaderRightContent (){
     
    const {user} = useSelector((state)=> state.auth)
    const{cartItems}= useSelector((state)=>state.shopCart);
    const [openCartSheet, setOpenCartSheet] =useState(false)
    const navigate = useNavigate();
    const dispatch = useDispatch()


    function handleLogout(){
      dispatch(resetTokenAndCredentials())
      sessionStorage.clear();
      navigate('/auth/login') 
      
      // dispatch(logoutUser())

    }

    useEffect(()=>{
      dispatch(fetchCartItems(user?.id))
    },[dispatch])


    return <div className="flex items-center gap-4">
<Sheet open ={openCartSheet} onOpenChange={()=>setOpenCartSheet(false)}>
  <Button onClick={()=>setOpenCartSheet(true)} variant="outline" size="icon" className="relative">
    <ShoppingCart  className="w-8 h-8 text-white"/>
     <span className="absolute top-[-5px] right-[2px] text-sm font-bold"> {cartItems?.items?.length || 0 } </span>
    <span className="sr-only"> User Cart</span>
</Button>
<UserCartWrapper 
setOpenCartSheet={setOpenCartSheet}
cartItems={cartItems && cartItems.items && cartItems.items.length >0 ? cartItems.items : []}/>
</Sheet>



<DropdownMenu>
    <DropdownMenuTrigger asChild>
       
        <button type="button">
    <Avatar className=" h-6 w-6 bg-pink-500 text-white font-extrabold">
      {user?.userName[0].toUpperCase()}
    </Avatar>
  </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent side="right" className="w-56 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        <DropdownMenuLabel>Logged in as {user?.userName}</DropdownMenuLabel>
        <DropdownMenuSeparator/>
        <DropdownMenuItem onClick={()=>navigate("/shop/account")}>
            <UserCog  className="mr-2 h-4 w-4 text-black "/>
            Account
        </DropdownMenuItem>
         <DropdownMenuSeparator/>
         
         <DropdownMenuItem onClick={handleLogout}>
          
           <LogOut className="mr-2 h-4 w-4 text-black"/>
           
           Logout
           
        </DropdownMenuItem>
    </DropdownMenuContent>
</DropdownMenu>

     </div>
}


function ShoppingHeader () {

    const {isAuthenticated} = useSelector(state=>state.auth)
   
    return (
       <header className="fixed  top-0 left-0 z-40 w-full border-b bg-gray-700 ">

 <div className="flex justify-between  px-6 pt-3 pb-2 items-start">
<Link to='/shop/home' className="flex items-center gap-2">
<HousePlug  className="h-6 w-6" />
<span className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text  ">Sortify.com</span>

</Link>
  <Sheet>
    <SheetTrigger asChild>

    <Button variant="outline" size="icon" className="lg:hidden">
       <Menu className="h-6 w-6 text-white"/>
        <span className="sr-only">Toggle Menu</span>
    </Button>

    </SheetTrigger>
    <SheetContent side="left" className="w-full max-w-xs">
        <MenuItems/>
        <HeaderRightContent/>
    </SheetContent>
  </Sheet>
  <div className="hidden lg:block">
         <MenuItems/>
  </div>
  {
     <div className="hidden lg:block">
     <HeaderRightContent/>
     </div> 
  }
 </div>

       </header>
       
    )
  

}
export default ShoppingHeader