import ProductImageUpload from "@/components/admin-view/image-upload"
import { Button } from "@/components/ui/button"
import { addFeatureImage, getFeatureImage } from "@/store/common-slice"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"

function AdminDashboard () {


const [imageFile,setImageFile]= useState(null)
const [uploadedImageURL,setUploadedImageURL]= useState("")
 const [imageLoadingState,setImageLoadingState]=useState(false)
const dispatch = useDispatch();
const {featureImageList} = useSelector(state=>state.commonFeature)

//  function handleUploadFeatureImage() {
//     dispatchEvent(addFeatureImage(uploadedImageURL)).then((data)=>{
//       if(data?.payload?.success){
//         dispatch(getFeatureImage())
//         setImageFile(null);
//         setUploadedImageURL("")
//       }
//     })
//  }

//2  function handleUploadFeatureImage() {
//   dispatch(addFeatureImage(uploadedImageURL)).then((data) => {
//     if (data?.payload?.success) {
//       dispatch(getFeatureImage());
//       setImageFile(null);
//       setUploadedImageURL("");
//     }
//   });
// }

function handleUploadFeatureImage() {
  console.log("Uploading feature image URL:", uploadedImageURL);

  dispatch(addFeatureImage(uploadedImageURL)).then((data) => {
    console.log("addFeatureImage result:", data);

    if (data?.payload?.success) {
      dispatch(getFeatureImage()).then((resp) => {
        console.log("getFeatureImage result:", resp);
      });
      setImageFile(null);
      setUploadedImageURL("");
    }
  });
}



 useEffect(()=>{
    dispatch(getFeatureImage())
 },[dispatch])


return (
<div>


<ProductImageUpload 
imageFile={imageFile} 
setImageFile={setImageFile} 
uploadedImageURL={uploadedImageURL} 
setUploadedImageURL={setUploadedImageURL}
setImageLoadingState={setImageLoadingState}
imageLoadingState={imageLoadingState}
//isEditMode={currentEditedId !== null}
isEditMode={false}

isCustopmStyling={true}
 //setFormData={setFormData}
/>

<Button  onClick={handleUploadFeatureImage} className =" mt-5 w-full">Upload</Button>
<div className="flex flex-col gap-4 mt-5">
{
 featureImageList && featureImageList.length > 0 ?
 featureImageList.map(featureImgItem => 

 
        <div className="relative">
            <img
           
            src={featureImgItem.image }
         
            className="w-full h-[300px] object-cover rounded-t-lg"

              />
        </div> ) : null

}
</div>
</div>
)

}
export default AdminDashboard 