
import { Card ,CardContent, CardHeader,CardTitle } from "../ui/card"
import { Table,TableCell, TableHead, TableRow,TableHeader,TableBody } from "../ui/table"
import { Button } from "../ui/button"
import ShoppingOrderDetailsView from "./Order-details"
import { useEffect, useState } from "react"
import { Dialog } from "@radix-ui/react-dialog"
import { useDispatch } from "react-redux"
import {  getAllOrdersByUserId, getOrderDetails, resetOrderDetails } from "@/store/shop/order-slice"
import { useSelector } from "react-redux"; 
import { Badge } from "../ui/badge"

function ShoppingOrders() {

   
   


const [openDetailsDialog,setOpenDetailsDialog]=useState(false)
 const dispatch = useDispatch()
 const {user} = useSelector (state=>state.auth)
//  const {orderList} = useSelector ((state)=>state.shopOrder)

const { orderList = [], orderDetails = null } =
  useSelector((state) => state.shopOrder || {});




function handleFetchOrderDetails(getId) {
    dispatch(getOrderDetails(getId))
    
}

//  useEffect(()=>{
//     dispatch(getAllOrdersByUserId(user?.id))
//  },[dispatch])
 

useEffect(() => {
  if (user?.id) {
    dispatch(getAllOrdersByUserId(user.id));
  }
}, [dispatch, user?.id]);


 // console.log(orderList,"orderList");



useEffect(()=>{
    if(orderDetails !== null ) setOpenDetailsDialog(true)
},[orderDetails])



    return(
       <Card>
        <CardHeader>
            <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>

                <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Order Date</TableHead>
                    <TableHead>Order ShoppingOrderstatus</TableHead>
                    <TableHead>Order Price</TableHead>
                    <TableHead>
                        <span className="sr-only">Details</span>
                    </TableHead>
                </TableRow>
                    
                </TableHeader>
                <TableBody>
                {
                    orderList && orderList.length > 0 ? 
                    orderList.map(orderItem=> 
                     <TableRow>
                        <TableCell>{orderItem?._id}</TableCell>
                        <TableCell>{orderItem?.orderDate
                             ? orderItem.orderDate.split("T")[0]
                                 : "N/A"}
                        </TableCell>
                        <TableCell>
                        <Badge className={`py-1 px-3 ${
                        orderItem?.orderStatus === "confirmed" 
                   ? "bg-green-500" 
                   : orderItem?.orderStatus === "rejected" 
                   ? "bg-red-600"
                   : "bg-black" 
                        }`}>
                             
                             {orderItem?.orderStatus}
                        </Badge>

                        
                        </TableCell>
                        <TableCell>{orderItem?.totalAmount}</TableCell>
                        <TableCell>
                        <Dialog open={openDetailsDialog} 
                        onOpenChange={()=> {setOpenDetailsDialog(false)
                          dispatch(resetOrderDetails());
                        
                        }}>
                             <Button onClick={()=>handleFetchOrderDetails(orderItem?._id)}>View Details</Button>
                             <ShoppingOrderDetailsView orderDetails={orderDetails}/>
                        </Dialog>
                            
                        </TableCell>
                       
                    </TableRow> ) 
                    : null
                }
                   
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    )
    
}

export default ShoppingOrders