import { configureStore } from '@reduxjs/toolkit';
// Import your slice reducers here
import userSlice from "./user/userSlice";

export const store = configureStore({
  reducer: {
    // Define top-level state keys and their associated reducers
    user: userSlice,
  },
});
