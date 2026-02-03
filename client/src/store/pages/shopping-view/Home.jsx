import { Button } from '@/components/ui/button';
import banner1 from "../../../assets/banner-1.jpg";
import banner2 from "../../../assets/banner-2.jpg";
import banner3 from "../../../assets/banner-3.jpg";


import { BabyIcon, ChevronLeftIcon, CloudLightning, ShirtIcon, UmbrellaIcon, WatchIcon } from 'lucide-react';
import { CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { fetchAllFilteredProducts } from '@/store/shop/products-slice';
import { useDispatch, useSelector } from 'react-redux';
import ShoppingProductTile from '@/components/shopping-view/Product-tile';
import { useNavigate } from 'react-router-dom';

import { Card } from "@/components/ui/card";

import { useToast } from "@/components/ui/use-toast";
import { ChevronRightIcon } from "lucide-react";
import ProductDetailsDialog from "@/components/shopping-view/Product-details";
import {
  Check,
  Boxes,
  Cat,
  SwatchBook,
  Venus,
  Heading4
} from "lucide-react";

import { fetchProductDetails } from "@/store/shop/products-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { getFeatureImage } from '@/store/common-slice';


 const categoriesWithIcon =[
        {id : "men", label: "Men" ,icon : ShirtIcon},
        {id : "women", label: "Women" ,icon : CloudLightning},
        {id : "kids", label: "Kids" ,icon : BabyIcon},
        {id : "accessories", label: "Accessories" ,icon : WatchIcon},
        {id : "footwear", label: "Footwear" ,icon : UmbrellaIcon},
    ];

   const brandsWithIcon = [
        {id:"nike",label:"Nike", icon : Check },
        {id:"adidas",label:"Adidas",icon : Boxes },
        {id:"puma",label:"Puma",icon : Cat },
        {id:"levis",label:"Levis",icon : SwatchBook },
        {id:"zara",label:"Zara",icon :Venus },
        {id:"h&m",label:"H&M",icon :Heading4 },
    ]
 
 function ShoppingHome(){

    const [currentSlide,setCurrentSlide]=useState(0)
    const {productList,productDetails}= useSelector(state=>state.shopProducts)
   const {featureImageList} = useSelector(state=>state.commonFeature)
    const [openDetailsDialog,setOpenDetailsDialog]= useState(false)
    const {user}= useSelector(state=>state.auth)
    const dispatch =useDispatch();
    const navigate =useNavigate()
    const {toast} =useToast()

    

    function handleNavigateToListingPage(getCurrentItem,section){
        sessionStorage.removeItem('filters');
        const currentFilter ={
            [section] : [getCurrentItem.id]
        }
        sessionStorage.setItem("filters",JSON.stringify(currentFilter))
        navigate(`/shop/listing`)
    }

    
       function handleGetProductDetails(getCurrentProductId){
           dispatch(fetchProductDetails(getCurrentProductId))
       }


       
         function handleAddToCart(getCurrentProductId){
           console.log(getCurrentProductId);
           dispatch(addToCart({userId : user?.id, productId:getCurrentProductId, quantity:1})).then((data)=>{
               if (data?.payload?.success){
                   dispatch(fetchCartItems(user?.id))
                   toast({
                       title :"product is added to cart"
                   })
               }
           })
         }
    useEffect(()=>{
        if(productDetails !== null )setOpenDetailsDialog(true)
    },[productDetails])

useEffect(()=>{
 const timer = setInterval(()=>{
    setCurrentSlide(prevSlide=>(prevSlide+1)% featureImageList.length)
 },5000)
 
 return ()=> clearInterval(timer)  

},[featureImageList])

useEffect(()=>{
 dispatch(fetchAllFilteredProducts({filterParams : {} , sortParams : 'price-lowtohigh'}))
},[dispatch])

     useEffect(()=>{
    dispatch(getFeatureImage())
 },[dispatch])
 
 
 return (
  <div className="flex flex-col min-h-screen">

    {/* 🔥 FULL PAGE SLIDER (100vh) */}
    <div className="relative w-full h-[450px] overflow-hidden">
      {featureImageList && featureImageList.length > 0 ? featureImageList.map((slide, index) => (
        <img
          src={slide?.image}
          key={index}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000
            ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          alt=""
        />
      )) : null}

      {/* Left Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() =>
          setCurrentSlide((prev) => (prev - 1 + featureImageList.length) % featureImageList.length)
        }
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/80"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </Button>

      {/* Right Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() =>
          setCurrentSlide((prev) => (prev + 1) % featureImageList.length)
        }
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/80"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </Button>
    </div>

    {/* 🔵 Shop By Category */}
    <section className="py-3 bg-blue-100">
      <div className="container mx-auto bg-blue-100 px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Shop By Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-40 ">
          {categoriesWithIcon.map((categoryItem) => (
            <Card
              key={categoryItem.id}
              onClick={() =>
                handleNavigateToListingPage(categoryItem, "category")
              }
              className="cursor-pointer bg-red-100 hover:shadow-lg transition-shadow w-40 h-42"
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                <categoryItem.icon className="w-12 h-12 mb-4 text-primary" />
                <span className="font-bold">{categoryItem.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* 🔴 Shop By Brands */}
    <section className="py-3 bg-red-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Shop By Brands</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-30">
          {brandsWithIcon.map((brandItem) => (
            <Card
              key={brandItem.id}
              onClick={() =>
                handleNavigateToListingPage(brandItem, "brand")
              }
              className="cursor-pointer bg-blue-100 hover:shadow-lg transition-shadow w-40 h-42"
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                <brandItem.icon className="w-12 h-12 mb-4 text-primary" />
                <span className="font-bold">{brandItem.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* 🟦 Feature Products */}
    <section className="py-3 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Feature Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  ">
          {productList?.length > 0 &&
            productList.map((productItem) => (
              <ShoppingProductTile
                
                key={productItem.id}
                handleGetProductDetails={handleGetProductDetails}
                product={productItem}
                handleAddToCart={handleAddToCart}
              />
            ))}
        </div>
      </div>
    </section>

    {/* Product Details Dialog */}
    <ProductDetailsDialog
      open={openDetailsDialog}
      setOpen={setOpenDetailsDialog}
      productDetails={productDetails}
    />
  </div>
);

//     return (

//           <div className="flex flex-col min-h-screen">
//           <div className="relative w-full h-[600px] overflow-hidden">
//           {featureImageList.map((slide, index) => (
//   <img
//   src={slide}
//   key={index}
//   className={`w-full h-[500px] object-cover transition-opacity duration-1000
//     ${index === currentSlide ? "opacity-100 block" : "opacity-0 hidden"}`}
//   alt=""
// />

// ))}

//           <Button 
//           variant="outline" 
//           size="icon"
//           onClick={()=>setCurrentSlide(prevSlide=>(prevSlide -1 + featureImageList.length)%featureImageList.length)}
//           className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/80"
//           >
//             <ChevronLeftIcon className='w-4 h-4'/>
//           </Button>

//           <Button variant="outline" size="icon" className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80"
//              onClick={()=>setCurrentSlide(prevSlide=>(prevSlide  + 1 )%featureImageList.length)}
//              >
//             <ChevronRightIcon className='w-4 h-4'/>
//           </Button>

//           <section className="py-3 bg-blue-50">
//             <div className="container mx-auto bg-blue-100 px-4 ">
//                 <h2 className="text-3xl font-bold text-center mb-8">
//                     Shop By Category
//                 </h2>
//                 <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
//                     {
//                         categoriesWithIcon.map(categoryItem=> 
//                         <Card onClick={()=>handleNavigateToListingPage(categoryItem,'category')}
//                             className="cursor-pointer hover:shadow-lg transition-shadow">
//                                  <CardContent className="flex flex-col items-center justify-center p-6">
//                                   <categoryItem.icon className="w-12 h-12 mb-4 text-primary"/>
//                                   <span className='font-bold'>{categoryItem.label}</span>

//                                  </CardContent>
//                         </Card>)
//                     }
//                 </div>
//             </div>
//           </section>

//          <section className="py-3 bg-red-100">
//             <div className="container mx-auto px-4">
//                 <h2 className="text-3xl font-bold text-center mb-8">
//                     Shop By Brands
//                 </h2>
//                 <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4'>
//                     {
//                        brandsWithIcon.map(brandItem=> 
//                        <Card onClick={()=>handleNavigateToListingPage(brandItem,'brand')}className="cursor-pointer hover:shadow-lg transition-shadow">
//                                  <CardContent className="flex flex-col items-center justify-center p-6">
//                                   <brandItem.icon className="w-12 h-12 mb-4 text-primary"/>
//                                   <span className='font-bold'>{brandItem.label}</span>

//                                  </CardContent>
//                         </Card>)
//                     }
//                 </div>
//             </div>
//           </section>


//           <section className='py-3 bg-blue-150' >
//           <div className='container mx-auto px-4'>
//                <h2 className='text-3xl font-bold text-center mb-8'>
//            Feature Products
//             </h2>

//             <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
//             {
//                 productList && productList.length > 0 ?
//                 productList.map((productItem)=>(
//                     <ShoppingProductTile 
//                     handleGetProductDetails={handleGetProductDetails}
//                     product ={productItem}
//                     handleAddToCart={handleAddToCart}

//                     />
                    
//                 )) : null
//             }

//             </div>
//           </div>
          

//           </section>
//           <ProductDetailsDialog open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails}/>
//           </div>

//         </div>


// //   <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-white">

// //     {/* Banner */}
// //     <section className="snap-start h-screen">
// //       <div className="relative w-full h-full">
// //         {featureImageList.map((slide, index) => (
// //           <img
// //             src={slide}
// //             key={index}
// //             className={`w-full h-full object-cover ${index === currentSlide ? "block" : "hidden"}`}
// //             alt=""
// //           />
// //         ))}
// //         <Button
// //           variant="outline"
// //           size="icon"
// //           onClick={() => setCurrentSlide(prev => (prev - 1 + featureImageList.length) % featureImageList.length)}
// //           className="absolute top-1/2 left-4 -translate-y-1/2"
// //         >
// //           <ChevronLeftIcon className="w-6 h-6" />
// //         </Button>
// //         <Button
// //           variant="outline"
// //           size="icon"
// //           onClick={() => setCurrentSlide(prev => (prev + 1) % featureImageList.length)}
// //           className="absolute top-1/2 right-4 -translate-y-1/2"
// //         >
// //           <ChevronRightIcon className="w-6 h-6" />
// //         </Button>
// //       </div>
// //     </section>

// //     {/* Shop by Category */}
// //     <section className="snap-start h-screen">
// //       <h2 className="text-3xl font-bold text-center mb-8">Shop By Category</h2>
// //       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 px-4">
// //         {categoriesWithIcon.map(categoryItem =>
// //           <Card key={categoryItem.id} onClick={() => handleNavigateToListingPage(categoryItem, 'category')}>
// //             <CardContent className="flex flex-col items-center justify-center p-6">
// //               <categoryItem.icon className="w-12 h-12 mb-4" />
// //               <span className='font-bold'>{categoryItem.label}</span>
// //             </CardContent>
// //           </Card>
// //         )}
// //       </div>
// //     </section>

// //     {/* Shop by Brand */}
// //     <section className="snap-start h-screen">
// //       <h2 className="text-3xl font-bold text-center mb-8">Shop By Brands</h2>
// //       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 px-4">
// //         {brandsWithIcon.map(brandItem =>
// //           <Card key={brandItem.id} onClick={() => handleNavigateToListingPage(brandItem, 'brand')}>
// //             <CardContent className="flex flex-col items-center justify-center p-6">
// //               <brandItem.icon className="w-12 h-12 mb-4" />
// //               <span className='font-bold'>{brandItem.label}</span>
// //             </CardContent>
// //           </Card>
// //         )}
// //       </div>
// //     </section>

// //     {/* Feature Products */}
// //     <section className="snap-start h-screen">
// //       <h2 className='text-3xl font-bold text-center mb-8'>Feature Products</h2>
// //       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4'>
// //         {productList && productList.length > 0
// //           ? productList.map(productItem => (
// //               <ShoppingProductTile
// //                 key={productItem.id}
// //                 handleGetProductDetails={handleGetProductDetails}
// //                 product={productItem}
// //                 handleAddToCart={handleAddToCart}
// //               />
// //             ))
// //           : null}
// //       </div>
// //     </section>

// //     {/* Product Details Dialog */}
// //     <ProductDetailsDialog
// //       open={openDetailsDialog}
// //       setOpen={setOpenDetailsDialog}
// //       productDetails={productDetails}
// //     />
// //   </div>






      
//     )

 }
 export default ShoppingHome







