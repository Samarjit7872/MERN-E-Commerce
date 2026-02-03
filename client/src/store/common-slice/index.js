import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    isLoading : false ,
   featureImageList: []
}



export const getFeatureImage = createAsyncThunk(
  "/order/getFeatureImage",
  async () => {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/common/feature/get`
    ); 
    return response.data;
  }
);




export const addFeatureImage = createAsyncThunk(
  "/order/addFeatureImage",
  async (image, { rejectWithValue }) => {
    try {
      const response = await axios.post(
       `${import.meta.env.VITE_API_URL}/api/common/feature/add`,
        { image }
      );
      return response.data; 
    } catch (err) {
      console.log(
        "addFeatureImage error:",
        err.response?.data || err.message || err
      );
      return rejectWithValue(err.response?.data || { success: false });
    }
  }
);



const commonSlice = createSlice({
    name : "commonSlice",
    initialState ,
    reducers: {

    },
    extraReducers : (builder)=>{
        builder.addCase(getFeatureImage.pending, (state)=>{
            state.isLoading = true
        })
        
        .addCase(getFeatureImage.fulfilled, (state,action)=>{
            state.isLoading = false,
            state.featureImageList= action.payload.data


        }).addCase(getFeatureImage.rejected, (state)=>{
            state.isLoading = false,
            state.featureImageList =[]
        })
    }
})


export default commonSlice.reducer;