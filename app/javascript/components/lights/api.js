import { createAsyncThunk } from '@reduxjs/toolkit'

export const fetchLights = createAsyncThunk('api/fetchLights', async(_, { rejectWithValue }) => {
  try {
    const response = await fetch('lights/');
    if (!response.ok) throw new Error('failed to fetch data');
    return await response.json()
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchLight = createAsyncThunk('api/fetchLight', async(serviceId, { rejectWithValue }) => {
  try {
    const response = await fetch(`lights/${serviceId}`);
    if (!response.ok) throw new Error('failed to fetch data');
    return await response.json()
  } catch (error) {
    return rejectWithValue(error.message);
  }
})
