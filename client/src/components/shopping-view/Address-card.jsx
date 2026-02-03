import { Label } from "@radix-ui/react-label"
import { Card,CardContent, CardFooter } from "../ui/card"
import { Button } from "../ui/button"




function AddressCard({addressInfo,handleDeleteAddress,handleEditAddress,setCurrentSelectedAddress,selectedId}) {
    return(
        // <Card onClick={()=>setCurrentSelectedAddress  
        // ? () => setCurrentSelectedAddress(addressInfo):null } 
        // className={`cursor-pointer border-red-700 
        // ${
        // selectedId?.id ===addressInfo?._id 
        // ? "border-red-900 border-[4px]" 
        // : "border-black"}`
        // }>
        <Card
  onClick={() => setCurrentSelectedAddress && setCurrentSelectedAddress(addressInfo)}
  className={`cursor-pointer 
    ${
      selectedId?._id === addressInfo?._id
        ? "border-red-900 border-[4px]"
        : "border-black"
    }`}
>


        <CardContent className={`${selectedId === addressInfo?._id ? "border-black" : ""}grid p-4 gap-4`}>
            <Label>Address :{addressInfo?.address}</Label>
            <Label> City :{addressInfo?.city}</Label>
            <Label>Pincode:{addressInfo?.pincode}</Label>
            <Label>PhoneNo:{addressInfo?.phone}</Label>
            <Label>Notes:{addressInfo?.notes}</Label>
        </CardContent>

        <CardFooter className="flex justify-between p-3">
            <Button onClick={()=>handleEditAddress(addressInfo)}>Edit</Button>
            <Button onClick={()=>handleDeleteAddress(addressInfo)}>Delete</Button>
        </CardFooter>

        </Card>
    )
}
export default AddressCard