
import { Skeleton } from "@/components/ui/skeleton";

import axios from "axios";
import React, { useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
const Label = (props) => <label {...props} />;


function ProductImageUpload ({imageFile,setImageFile,uploadedImageURL,setUploadedImageURL,setImageLoadingState,imageLoadingState,isEditMode,isCustopmStyling=false}){


 const inputRef =useRef(null)

function handleImageFileChange(event){
    console.log(event.target.files);
    const selectedFile = event.target.files?.[0];
    if (selectedFile) setImageFile(selectedFile)

}
 
function handleDragOver(event){
    event.preventDefault()

}
function handleDrop(event){
    event.preventDefault()
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) setImageFile(droppedFile)

}

function handleRemoveImage(){
    setImageFile(null)
    if(inputRef.current){
        inputRef.current.value ='';
    }
}

  //console.log(imageFile);
  
  async function uploadImageToCloudinary() {
    setImageLoadingState(true)
    const data =new FormData();
    data.append('my_file', imageFile)
    const response =await axios.post(`${import.meta.env.VITE_API_URL}/api/admin/products/upload-image`,data)
    
    console.log(response,"response")
    if(response?.data?.success) {
      setUploadedImageURL(response.data.result.url) 
     // setFormData((prev) => ({ ...prev, image: response.data.result.url }));
      setImageLoadingState(false)
    }   

  }
  
  useEffect(()=>{
    if(imageFile !== null) uploadImageToCloudinary()

  },[imageFile])
 
    return(
        <div className={`w-full mt-4 ${isCustopmStyling ? '' : ' max-w-md mx-auto' }`}>
          
          <Label className="text-lg font-semibold mb-2 block ">Upload Image</Label>

          <div 
          
          onDragOver={handleDragOver} 
          onDrop={handleDrop} 
          className={`${isEditMode ? "opacity-60" : ""
          } border-4 border-dashed rounded-lg p-4`}>
           
            <input 
            id="image-upload" 
            type ="file"
           className="hidden"
            ref={inputRef}
            onChange={handleImageFileChange}
            disabled={isEditMode}

            />
            {
                !imageFile ? 
                <Label htmlFor="image-upload" className={`${isEditMode ? 'cursor-not-allowed' : '' }flex flex-col items-center justify-center h-32 cursor-pointer`}>
                <UploadCloudIcon className=" w-10 h-10 text-muted-foreground mb-2 "/>
                   <span>Drag & drop or click to upload image </span>
                </Label> : (

                    imageLoadingState ?(

                    <Skeleton className="h-10 bg-gray-100"/>
                    ) : 
                     
                    
                    <div className=" flex items-center justify-between">
                      <div className="flex items-center">
                      <FileIcon className="w-8 text-primary mr-2 h-8"/>

                      </div>
                      <p className="text-sm font-medium">{ imageFile.name }</p>
                      <Button variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-foreground" 
                      onClick={handleRemoveImage}>
                        <XIcon className="w-4 h-4"/>
                        <span className="sr-only">Remove File</span>
                      </Button>
                    </div>
                    )
            }
          </div>

        </div>
    )
}
export default ProductImageUpload;