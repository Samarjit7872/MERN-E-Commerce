import ProductDetailsDialog from "@/components/shopping-view/Product-details";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { getSearchResults, resetSearchResults } from "@/store/shop/search-slice";
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import ShoppingProductTile from "@/components/shopping-view/Product-tile";


function SearchProducts() {
   
   const [keyword,setKeyword] = useState('');
   const [openDetailsDialog,setOpenDetailsDialog] = useState(false)
   const [searchParams,setSearchParams] = useSearchParams();
   const {searchResults} =useSelector(state=>state.shopSearch)
   const {productDetails} =useSelector(state=>state.shopProducts)
   const {user} =useSelector(state=>state.auth)
   const dispatch =useDispatch()
   const {cartItems} = useSelector((state)=>state.shopCart)
   const {toast} = useToast()



//    useEffect(()=>{
//     if(keyword && keyword.trim() !== '' && keyword.trim().length > 3 ){
//         setTimeout(()=>{

//          setSearchParams(new URLSearchParams(`?keyword = ${keyword}`))
//           dispatch(getSearchResults(keyword)) 

//         },1000)
//     }else{

//         setSearchParams(new URLSearchParams(`?keyword = ${keyword}`))
//         dispatch (resetSearchResults())
//     }

//    },[keyword])

useEffect(() => {
  const cleanKeyword = keyword.trim();

  if (cleanKeyword && cleanKeyword.length > 3) {
    const delay = setTimeout(() => {
      // set ?keyword=xxx in URL (no spaces)
      setSearchParams({ keyword: cleanKeyword });

      // pass object so thunk can build /api/shop/search?keyword=...
      dispatch(getSearchResults({ keyword: cleanKeyword }));
    }, 500);

    return () => clearTimeout(delay);
  } else {
    setSearchParams({ keyword: cleanKeyword });
    dispatch(resetSearchResults());
  }
}, [keyword, dispatch, setSearchParams]);


    function handleAddToCart(getCurrentProductId,getTotalStock){
   
   let getCartItems =cartItems.items || [];

   if (getCartItems.length) {
    const indexOfCurrentItem = getCartItems.findIndex(item=> item.productId === getCurrentProductId)


    if (indexOfCurrentItem > -1) {
   
         const getQuantity = getCartItems[indexOfCurrentItem].quantity

         if (getQuantity + 1 > getTotalStock ) {
            toast({
                title : `Only ${getQuantity} quantity can be added for this item`,
                variant : 'destructive'
            })

            return ;
         }
        
    }
   


   }


    dispatch(addToCart({userId : user?.id, productId:getCurrentProductId, quantity:1})).then((data)=>{
        if (data?.payload?.success){
            dispatch(fetchCartItems(user?.id))
            toast({
                title :"product is added to cart"
            })
        }
    })
  }

  function handleGetProductDetails(getCurrentProductId){
    console.log(getCurrentProductId)
    dispatch(fetchProductDetails(getCurrentProductId))
   }

  useEffect(()=>{
        if(productDetails !== null) setOpenDetailsDialog(true)
    },[productDetails])
   
//    return(
// <div className="container mx-auto md:px-6 px-4 py-8">

// <div className="flex justify-center mb-8">
//     <Input  value = {keyword} name = " keyword" onChange = {(event)=>setKeyword(event.target.value)}className=" py-6"
//         placeholder = "Search Products..."
//     />
// </div>

// {
//     !searchResults.length ? <h1 className="text-5xl font-extrabold" >noResult found</h1> : null
// }
//      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"> 
     
//      {
//         searchResults.map(item=>
//          <ShoppingProductTile 
//          key={item._id || item.id}
//          handleAddToCart= {handleAddToCart}
//          product={item}
//             handleGetProductDetails={handleGetProductDetails}
//          />) 
//      }
//      </div>
//      <ProductDetailsDialog open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails}/>
// </div>
//     )


  return (
    <div className="container mx-auto md:px-6 px-4 py-14">
      {/* Sticky search bar */}
      <div className="sticky top-0 z-20 bg-white pt-4 pb-6">
        <div className="flex justify-center">
          <Input
            value={keyword}
            name="keyword"
            onChange={(event) => setKeyword(event.target.value)}
            className="py-6 max-w-xl w-full"
            placeholder="Search Products..."
          />
        </div>
      </div>

      {/* Results */}
      {!searchResults.length ? (
        <h1 className="text-5xl font-extrabold mt-6">noResult found</h1>
      ) : null}

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {searchResults.map((item) => (
          <ShoppingProductTile
            key={item._id || item.id}
            handleAddToCart={handleAddToCart}
            product={item}
            handleGetProductDetails={handleGetProductDetails}
          />
        ))}
      </div>

      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );



}
export default SearchProducts