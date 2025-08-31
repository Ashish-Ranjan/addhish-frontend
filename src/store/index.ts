import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// Import slices
import cartSlice from './slices/cartSlice';
import userSlice from './slices/userSlice';
import searchSlice from './slices/searchSlice';
import personalizationSlice from './slices/personalizationSlice';
import analyticsSlice from './slices/analyticsSlice';

// Configure store
export const store = configureStore({
  reducer: {
    cart: cartSlice,
    user: userSlice,
    search: searchSlice,
    personalization: personalizationSlice,
    analytics: analyticsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        // Ignore these field paths in all actions
        ignoredActionsPaths: ['payload.timestamp'],
        // Ignore these paths in the state
        ignoredPaths: ['register'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Selectors for common state patterns
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartCount = (state: RootState) => state.cart.items.reduce((count, item) => count + item.quantity, 0);
export const selectIsAuthenticated = (state: RootState) => state.user.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.user.currentUser;
export const selectRecentSearches = (state: RootState) => state.search.recentSearches;
export const selectUserPreferences = (state: RootState) => state.personalization.preferences;
export const selectRecommendations = (state: RootState) => state.personalization.recommendations;

export default store;