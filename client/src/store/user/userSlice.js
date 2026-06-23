import { createSlice } from '@reduxjs/toolkit';
import { fetchUsers } from './userthunk';

// 1. Define the initial state
const initialState = {     // Stores user data object (e.g., id, name, email)
  isAuthenticated: false,
  loading: false,
  error: null,
};

// 2. Create the slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login:()=>{
        console.log("hello reducer")
    },
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.userInfo = action.payload; // Payload contains user data
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;   // Payload contains error message
    },
    logout: (state) => {
      state.userInfo = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle the request starting
      .addCase(fetchUsers.pending, (state) => {
        console.log("pending")
      })
      // Handle successful data retrieval
      .addCase(fetchUsers.fulfilled, (state, action) => {
        console.log("fullfilled")
      })
      // Handle request failure
      .addCase(fetchUsers.rejected, (state, action) => {
        console.log("rejected")
      });
  },
});

// 3. Export auto-generated action creators
export const { login,loginStart, loginSuccess, loginFailure, logout } = userSlice.actions;

// 4. Export the reducer to hook it to the store
export default userSlice.reducer;
