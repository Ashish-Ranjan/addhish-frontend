import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types';

interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'hi' | 'auto';
  currency: 'INR' | 'USD';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    promotional: boolean;
    orderUpdates: boolean;
    priceDrops: boolean;
  };
  privacy: {
    shareData: boolean;
    targetedAds: boolean;
    analytics: boolean;
  };
  shipping: {
    defaultAddress?: string;
    preferredDeliveryTime: 'morning' | 'afternoon' | 'evening' | 'anytime';
    specialInstructions?: string;
  };
  display: {
    itemsPerPage: 12 | 24 | 48;
    viewMode: 'grid' | 'list';
    sortBy: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
  };
}

interface UserState {
  // Authentication
  isAuthenticated: boolean;
  currentUser: User | null;
  token: string | null;
  refreshToken: string | null;
  
  // User Profile
  preferences: UserPreferences;
  addresses: Array<{
    id: string;
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
    type: 'home' | 'work' | 'other';
  }>;
  
  // Payment Methods
  paymentMethods: Array<{
    id: string;
    type: 'card' | 'upi' | 'wallet' | 'bank';
    last4?: string;
    cardType?: 'visa' | 'mastercard' | 'amex' | 'rupay';
    upiId?: string;
    walletType?: string;
    isDefault: boolean;
  }>;
  
  // User Activity
  wishlist: string[]; // Product IDs
  recentlyViewed: Array<{
    productId: string;
    viewedAt: string;
  }>;
  orderHistory: string[]; // Order IDs
  
  // UI State
  isLoading: boolean;
  error: string | null;
  lastActiveAt: string | null;
  
  // Session Management
  sessionStartTime: string | null;
  deviceInfo?: {
    type: 'mobile' | 'tablet' | 'desktop';
    browser: string;
    os: string;
    screenSize: { width: number; height: number };
  };
}

const defaultPreferences: UserPreferences = {
  theme: 'auto',
  language: 'auto',
  currency: 'INR',
  notifications: {
    email: true,
    push: true,
    sms: false,
    promotional: true,
    orderUpdates: true,
    priceDrops: true,
  },
  privacy: {
    shareData: false,
    targetedAds: true,
    analytics: true,
  },
  shipping: {
    preferredDeliveryTime: 'anytime',
  },
  display: {
    itemsPerPage: 24,
    viewMode: 'grid',
    sortBy: 'relevance',
  },
};

const initialState: UserState = {
  isAuthenticated: false,
  currentUser: null,
  token: null,
  refreshToken: null,
  preferences: defaultPreferences,
  addresses: [],
  paymentMethods: [],
  wishlist: [],
  recentlyViewed: [],
  orderHistory: [],
  isLoading: false,
  error: null,
  lastActiveAt: null,
  sessionStartTime: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Authentication Actions
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },

    loginSuccess: (state, action: PayloadAction<{ user: User; token: string; refreshToken: string }>) => {
      const { user, token, refreshToken } = action.payload;
      state.isAuthenticated = true;
      state.currentUser = user;
      state.token = token;
      state.refreshToken = refreshToken;
      state.isLoading = false;
      state.error = null;
      state.sessionStartTime = new Date().toISOString();
      state.lastActiveAt = new Date().toISOString();
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      state.token = null;
      state.refreshToken = null;
      state.isLoading = false;
      state.error = action.payload;
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      state.token = null;
      state.refreshToken = null;
      state.error = null;
      state.sessionStartTime = null;
      // Keep preferences and local data
    },

    // User Profile Actions
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },

    updatePreferences: (state, action: PayloadAction<Partial<UserPreferences>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    // Address Management
    addAddress: (state, action: PayloadAction<UserState['addresses'][0]>) => {
      state.addresses.push(action.payload);
    },

    updateAddress: (state, action: PayloadAction<{ id: string; address: Partial<UserState['addresses'][0]> }>) => {
      const { id, address } = action.payload;
      const index = state.addresses.findIndex(addr => addr.id === id);
      if (index >= 0) {
        state.addresses[index] = { ...state.addresses[index], ...address };
      }
    },

    removeAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter(addr => addr.id !== action.payload);
    },

    setDefaultAddress: (state, action: PayloadAction<string>) => {
      state.addresses.forEach(addr => {
        addr.isDefault = addr.id === action.payload;
      });
    },

    // Payment Methods
    addPaymentMethod: (state, action: PayloadAction<UserState['paymentMethods'][0]>) => {
      state.paymentMethods.push(action.payload);
    },

    removePaymentMethod: (state, action: PayloadAction<string>) => {
      state.paymentMethods = state.paymentMethods.filter(method => method.id !== action.payload);
    },

    setDefaultPaymentMethod: (state, action: PayloadAction<string>) => {
      state.paymentMethods.forEach(method => {
        method.isDefault = method.id === action.payload;
      });
    },

    // Wishlist Management
    addToWishlist: (state, action: PayloadAction<string>) => {
      if (!state.wishlist.includes(action.payload)) {
        state.wishlist.push(action.payload);
      }
    },

    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.wishlist = state.wishlist.filter(id => id !== action.payload);
    },

    clearWishlist: (state) => {
      state.wishlist = [];
    },

    // Recently Viewed
    addToRecentlyViewed: (state, action: PayloadAction<string>) => {
      const productId = action.payload;
      // Remove if already exists
      state.recentlyViewed = state.recentlyViewed.filter(item => item.productId !== productId);
      // Add to beginning
      state.recentlyViewed.unshift({
        productId,
        viewedAt: new Date().toISOString(),
      });
      // Keep only last 50 items
      state.recentlyViewed = state.recentlyViewed.slice(0, 50);
    },

    clearRecentlyViewed: (state) => {
      state.recentlyViewed = [];
    },

    // Activity Tracking
    updateLastActive: (state) => {
      state.lastActiveAt = new Date().toISOString();
    },

    setDeviceInfo: (state, action: PayloadAction<UserState['deviceInfo']>) => {
      state.deviceInfo = action.payload;
    },

    // Loading and Error States
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },

    // Token Management
    updateTokens: (state, action: PayloadAction<{ token: string; refreshToken: string }>) => {
      const { token, refreshToken } = action.payload;
      state.token = token;
      state.refreshToken = refreshToken;
    },

    // Bulk Data Updates (for sync)
    syncUserData: (state, action: PayloadAction<Partial<UserState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateProfile,
  updatePreferences,
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  addPaymentMethod,
  removePaymentMethod,
  setDefaultPaymentMethod,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  addToRecentlyViewed,
  clearRecentlyViewed,
  updateLastActive,
  setDeviceInfo,
  setLoading,
  setError,
  clearError,
  updateTokens,
  syncUserData,
} = userSlice.actions;

export default userSlice.reducer;

// Async Thunks
export const loginUser = (credentials: { email: string; password: string }) => 
  async (dispatch: any) => {
    dispatch(loginStart());
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      if (response.ok) {
        const data = await response.json();
        dispatch(loginSuccess({
          user: data.user,
          token: data.token,
          refreshToken: data.refreshToken,
        }));
        
        // Store tokens in localStorage for persistence
        localStorage.setItem('token', data.token);
        localStorage.setItem('refreshToken', data.refreshToken);
      } else {
        const errorData = await response.json();
        dispatch(loginFailure(errorData.message || 'Login failed'));
      }
    } catch (error) {
      dispatch(loginFailure('Network error occurred'));
    }
  };

export const logoutUser = () => async (dispatch: any, getState: any) => {
  try {
    const { token } = getState().user;
    
    // Call logout API
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Logout API failed:', error);
  } finally {
    // Clear local storage
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    
    // Clear Redux state
    dispatch(logout());
  }
};

export const refreshUserToken = () => async (dispatch: any, getState: any) => {
  const { refreshToken } = getState().user;
  
  if (!refreshToken) {
    dispatch(logout());
    return;
  }

  try {
    const response = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (response.ok) {
      const data = await response.json();
      dispatch(updateTokens({
        token: data.token,
        refreshToken: data.refreshToken,
      }));
      
      // Update localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('refreshToken', data.refreshToken);
    } else {
      // Refresh token is invalid, logout user
      dispatch(logout());
    }
  } catch (error) {
    console.error('Token refresh failed:', error);
    dispatch(logout());
  }
};

export const initializeAuth = () => async (dispatch: any) => {
  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');

  if (token && refreshToken) {
    try {
      // Verify token with backend
      const response = await fetch('/api/auth/verify', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        dispatch(loginSuccess({
          user: data.user,
          token,
          refreshToken,
        }));
      } else {
        // Token invalid, try to refresh
        dispatch(refreshUserToken());
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
      // Clear invalid tokens
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
  }
};