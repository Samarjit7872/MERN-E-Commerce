import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

axios.defaults.baseURL = `${import.meta.env.VITE_API_URL}`;
axios.defaults.withCredentials = true;


const initialState = {
isAuthenticated : false,
isLoading : false,
user: null,
token : null


}

export const registerUser = createAsyncThunk('/auth/login',
    async(FormData)=>{
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`,FormData,{
            withCredentials: true

        })
        return response.data
    }
);

export const loginUser = createAsyncThunk('/auth/register',
    async(FormData)=>{
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`,FormData,{
            withCredentials: true

        })
        return response.data
    }
);


export const logoutUser = createAsyncThunk(
    '/auth/logout',
    async()=>{
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/logout`,{},
        {
            withCredentials: true

        })
        return response.data
    }
);




// export const checkAuth = createAsyncThunk(
//   '/auth/checkAuth',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await axios.get('/api/auth/check-auth', {
//         withCredentials: true,
//         headers: {
//           'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
//         },
//       });
//       return response.data; 
//     } catch (err) {
    
//       if (err.response?.status === 401) {
//         return rejectWithValue({
//           success: false,
//           message: 'Not authenticated',
//         });
//       }
//       return rejectWithValue(
//         err.response?.data || { success: false, message: 'Server error' }
//       );
//     }
//   }
// );


export const checkAuth = createAsyncThunk(
  '/auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/auth/check-auth', {
        withCredentials: true,
        headers: {
            Authorization: `Bearer ${token}`,
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      });
      return response.data; 
    } catch (err) {
    
      if (err.response?.status === 401) {
        return rejectWithValue({
          success: false,
          message: 'Not authenticated',
        });
      }
      return rejectWithValue(
        err.response?.data || { success: false, message: 'Server error' }
      );
    }
  }
);




const authSlice = createSlice({

name: 'auth',
initialState,
reducers: {
    setUser : (state,action)=> {},
    resetTokenAndCredentials : (state)=>{
       
        state.isAuthenticated = false ;
        state.user = null ;
        state.token = null ;
    }

},

extraReducers : (builder)=>{
    builder
    .addCase (registerUser.pending,(state)=>{
        state.isLoading  = true
    }).addCase(registerUser.fulfilled, (state,action)=>{
        state.isLoading = false ;
        state.user = null;
        state.isAuthenticated = false
    }).addCase(registerUser.rejected, (state,action)=>{
        state.isLoading = false 
        state.user = null
        state.isAuthenticated = false
    })
    
    .addCase (loginUser.pending,(state)=>{
        state.isLoading  = true
    })
    .addCase(loginUser.fulfilled, (state,action)=>{
        console.log(action)
        state.isLoading = false
        state.user =  action.payload.success ? action.payload.user : null ;
        state.isAuthenticated = action.payload.success  ;
        state.token = action.payload.token ;
        sessionStorage.setItem('token',JSON.stringify(action.payload.token));
    })
    .addCase(loginUser.rejected, (state,action)=>{
        state.isLoading = false 
        state.user = null
        state.isAuthenticated = false
        state.token = null ;
    })

    .addCase (checkAuth.pending,(state)=>{
        state.isLoading  = true
    }).addCase(checkAuth.fulfilled, (state,action)=>{
        state.isLoading = false ;
        state.user = action.payload.success ? action.payload.user : null
        state.isAuthenticated = action.payload.success
    }).addCase(checkAuth.rejected, (state,action)=>{
        state.isLoading = false 
        state.user = null
        state.isAuthenticated = false
    })
    .addCase(logoutUser.fulfilled, (state,action)=>{
        state.isLoading = false ;
        state.user =  null
        state.isAuthenticated = false
    })
}

});


export const {setUser,resetTokenAndCredentials} = authSlice.actions;

export default authSlice.reducer;


