import CommonForm from "@/components/common/Form"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { addProductFormElements } from "@/config"

import { useToast } from "@/components/ui/use-toast";

import { Fragment, useEffect, useState } from "react"
import { Button } from "@/components/ui/button";
import ProductImageUpload from "@/components/admin-view/image-upload";
import { addNewProduct, deleteProduct, editProduct, fetchAllProducts } from "@/store/admin/products-slice";
import { useDispatch } from "react-redux";
import AdminProductTile from "@/components/admin-view/product-tile";

import { useSelector } from "react-redux";

const initialFormData ={
    image : null,
    title : '',
    description: '',
    category :'',
    brand :'',
    price :'',
    salePrice :'',
    totalStock:''
}

function AdminProducts () {

    const [openCreateProductsDialog,setOpenCreateProductsDialog] = useState(false)
    const [formData,setFormData]=useState(initialFormData)
    const [imageFile,setImageFile]= useState(null)
    const [uploadedImageURL,setUploadedImageURL]= useState("")
    const [imageLoadingState,setImageLoadingState]=useState(false)
    const [currentEditedId,setCurrentEditedId]=useState(null)
    const{productList}=useSelector(state=>state.adminProducts)
    const dispatch =useDispatch();
    const {toast} = useToast()

function onSubmit (event){
    event.preventDefault();
    
    console.log("Submitting product:", {
  ...formData,
  image: uploadedImageURL
});


    currentEditedId !== null ? 
    dispatch(editProduct({
        id : currentEditedId , formData
    })).then((data)=>{
      console.log(data,'edit');
      
      if(data?.payload?.success){
        dispatch(fetchAllProducts());
        setFormData(initialFormData);
        setOpenCreateProductsDialog(false);
        setCurrentEditedId(null);
      }


    })
   : dispatch(addNewProduct({
        ...formData,
        image : uploadedImageURL
    })).then((data)=>{
        console.log(data);
        if(data?.payload?.success){
            dispatch(fetchAllProducts())
            setOpenCreateProductsDialog(false)
            setImageFile(null);
            setFormData(initialFormData)
            toast ({
                title : 'product added succesfully'
            })
        }

    })

}

function handleDelete(getCurrentProductId){
   // console.log(getCurrentProductId)
  dispatch(deleteProduct(getCurrentProductId)).then((data)=>{
    if (data?.payload?.success){
        dispatch(fetchAllProducts());
    }
  })


}

function isFormValid(){
    return Object.keys(formData)
    .map((key)=>formData[key] !== "")
    .every((item)=>item);
}

function isFormValid() {
  return Object.values(formData).every(
    (value) => value !== "" && value !== null
  );
}
// function isFormValid() {
//   return (
//     formData.title !== "" &&
//     formData.description !== "" &&
//     formData.category !== "" &&
//     formData.brand !== "" &&
//     formData.price !== "" &&
//     formData.salePrice !== "" &&
//     formData.totalStock !== "" &&
//     uploadedImageURL !== ""
//   );
// }


useEffect(()=>{
    dispatch(fetchAllProducts())

},[dispatch])

 
console.log(productList,"formData");

return (
<Fragment >
<div className="mb-5 w-full flex justify-end ">

<Button  onClick={()=> setOpenCreateProductsDialog(true)}  className="bg-blue-500 text-white">Add New Product </Button>
{/* <Button 
  onClick={() => {
    setOpenCreateProductsDialog(true);
    setCurrentEditedId(null);           // Important: Always reset!
    setFormData(initialFormData);       // Reset form to blank
    setImageFile(null);                 // Reset image
    setUploadedImageURL("");            // Reset uploaded image url
  }}  
  className="bg-blue-500 text-white"
>
  Add New Product 
</Button> */}

      
      
</div>

<div className="grid gap-4 md:grid-col-3 lg:grid-cols-4"> 

{
    productList && productList.length > 0 ?
    productList.map((productItem) =>(
         <AdminProductTile 
         setFormData={setFormData} 
         setOpenCreateProductsDialog={setOpenCreateProductsDialog} 
         setCurrentEditedId={setCurrentEditedId}
         product={productItem} 
            handleDelete={handleDelete}
         />  ))
         
         : null
}

</div>

<Sheet open={openCreateProductsDialog}
onOpenChange= {()=>{
    setOpenCreateProductsDialog(false);
    setCurrentEditedId(null);
    setFormData(initialFormData);
    setImageFile(null);
    setUploadedImageURL("");
}}
>
<SheetContent side="right" className="max-h-screen overflow-y-auto">
<SheetHeader>

    <SheetTitle>
    {
         currentEditedId !== null ? 
         'Edit Product ' : 'Add New Product'
    }
    </SheetTitle>
</SheetHeader>

<ProductImageUpload 
imageFile={imageFile} 
setImageFile={setImageFile} 
uploadedImageURL={uploadedImageURL} 
setUploadedImageURL={setUploadedImageURL}
setImageLoadingState={setImageLoadingState}
imageLoadingState={imageLoadingState}
isEditMode={currentEditedId !== null}
 //setFormData={setFormData}
/>

<div className="py-6">
    <CommonForm
        onSubmit={onSubmit}
        formData={formData}
        setFormData={setFormData}
        buttonText= {currentEditedId !==null ? "Edit" : "Add"}
        formControls={addProductFormElements}
       // isBtnDisabled = {!isFormValid()}  
       isBtnDisabled={false}
    />
</div>

</SheetContent>

</Sheet>

</Fragment>
)

}
export default AdminProducts