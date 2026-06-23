import {  createAsyncThunk } from '@reduxjs/toolkit'


export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    console.log("thunk you")// This becomes the action.payload on fulfilled
  }
);