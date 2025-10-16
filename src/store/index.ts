import { configureStore } from '@reduxjs/toolkit';
import analyticsReducer from './slices/analyticsSlice';

export const store = configureStore({
  reducer: {
    analytics: analyticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;