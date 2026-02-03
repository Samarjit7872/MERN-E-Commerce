import axios from "axios";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { Type } from "lucide-react"

const initialState= {
    isLoading : false,
    productList : [],
    
}


export const addNewProduct = createAsyncThunk(
  "/products/addnewproduct",
  async(formData) => {
    // Build payload: Only send fields needed, as JSON
    const payload = {
      image: formData.image,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      brand: formData.brand,
      price: formData.price,
      salePrice: formData.salePrice,
      totalStock: formData.totalStock
    };
    const result = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/admin/products/add`,
      payload,
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );
    return result?.data;
  }
);



export const fetchAllProducts = createAsyncThunk(
    "/products/fetchAllProducts",
    async()=>{
    
    
      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/admin/products/`,)

        return result?.data;
})




export const editProduct = createAsyncThunk(
    "/products/editProduct",
    async({id,formData})=>{
    const result = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/admin/products/edit/${id}`,
        formData,
        {
            headers : {
               'Content-Type': 'application/json'
            }
        })

        return result?.data;
})



export const deleteProduct = createAsyncThunk(
    "/products/deleteProduct",
    async(id)=>{
    const result = await axios.delete(
       `${import.meta.env.VITE_API_URL}/api/admin/products/delete/${id}`,
        )

        return result?.data;
})




const AdminProductsSlice = createSlice({
    name : 'adminProducts',
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(fetchAllProducts.pending,(state)=>{
            state.isLoading = true
        }).addCase(fetchAllProducts.fulfilled,(state,action)=>{
          //  console.log( action.payload)
            
            state.isLoading =false
            state.productList = action.payload.data
        })
        .addCase(fetchAllProducts.rejected,(state,action)=>{
          
            
            state.isLoading = false
            state.productList = []

    })
},

})

export default AdminProductsSlice.reducer;