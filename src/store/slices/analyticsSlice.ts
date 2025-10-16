import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AnalyticsData, AnalyticsState } from '../../types/analytics.js';
import { analyticsService } from '../../services/analyticsService';

const initialState: AnalyticsState = {
  data: null,
  loading: false,
  error: null,
  lastUpdated: null,
};

// Async thunk for fetching analytics data
export const fetchAnalyticsData = createAsyncThunk(
  'analytics/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      const data = await analyticsService.getAnalyticsData();
      return data;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setLastUpdated: (state, action) => {
      state.lastUpdated = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalyticsData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchAnalyticsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setLastUpdated } = analyticsSlice.actions;
export default analyticsSlice.reducer;