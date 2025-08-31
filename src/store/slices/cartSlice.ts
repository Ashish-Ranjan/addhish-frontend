import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
  selectedVariant?: {
    color?: string;
    size?: string;
    storage?: string;
    [key: string]: any;
  };
}

interface CartState {
  items: CartItem[];
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  isLoading: boolean;
  lastUpdated: string | null;
  appliedCoupon?: {
    code: string;
    discount: number;
    type: 'percentage' | 'fixed';
  };
  shippingAddress?: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  estimatedDelivery?: string;
}

const initialState: CartState = {
  items: [],
  total: 0,
  subtotal: 0,
  tax: 0,
  shipping: 0,
  discount: 0,
  isLoading: false,
  lastUpdated: null,
};

// Helper functions
const calculateSubtotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
};

const calculateTax = (subtotal: number): number => {
  return Math.round(subtotal * 0.08 * 100) / 100; // 8% tax rate
};

const calculateShipping = (subtotal: number): number => {
  return subtotal >= 500 ? 0 : 50; // Free shipping over ₹500
};

const calculateTotal = (subtotal: number, tax: number, shipping: number, discount: number): number => {
  return Math.max(0, subtotal + tax + shipping - discount);
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart
    addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number; variant?: any }>) => {
      const { product, quantity = 1, variant } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && 
        JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
      );

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        state.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        state.items.push({
          product,
          quantity,
          addedAt: new Date().toISOString(),
          selectedVariant: variant,
        });
      }

      // Recalculate totals
      state.subtotal = calculateSubtotal(state.items);
      state.tax = calculateTax(state.subtotal);
      state.shipping = calculateShipping(state.subtotal);
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
      state.lastUpdated = new Date().toISOString();
    },

    // Remove item from cart
    removeFromCart: (state, action: PayloadAction<{ productId: string; variant?: any }>) => {
      const { productId, variant } = action.payload;
      state.items = state.items.filter(
        item => !(item.product.id === productId && 
        JSON.stringify(item.selectedVariant) === JSON.stringify(variant))
      );

      // Recalculate totals
      state.subtotal = calculateSubtotal(state.items);
      state.tax = calculateTax(state.subtotal);
      state.shipping = calculateShipping(state.subtotal);
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
      state.lastUpdated = new Date().toISOString();
    },

    // Update item quantity
    updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number; variant?: any }>) => {
      const { productId, quantity, variant } = action.payload;
      const itemIndex = state.items.findIndex(
        item => item.product.id === productId && 
        JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
      );

      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or negative
          state.items.splice(itemIndex, 1);
        } else {
          state.items[itemIndex].quantity = quantity;
        }

        // Recalculate totals
        state.subtotal = calculateSubtotal(state.items);
        state.tax = calculateTax(state.subtotal);
        state.shipping = calculateShipping(state.subtotal);
        state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
        state.lastUpdated = new Date().toISOString();
      }
    },

    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.tax = 0;
      state.shipping = 0;
      state.total = 0;
      state.discount = 0;
      state.appliedCoupon = undefined;
      state.lastUpdated = new Date().toISOString();
    },

    // Apply coupon
    applyCoupon: (state, action: PayloadAction<{ code: string; discount: number; type: 'percentage' | 'fixed' }>) => {
      const { code, discount, type } = action.payload;
      
      if (type === 'percentage') {
        state.discount = Math.round(state.subtotal * (discount / 100) * 100) / 100;
      } else {
        state.discount = Math.min(discount, state.subtotal);
      }

      state.appliedCoupon = { code, discount, type };
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
      state.lastUpdated = new Date().toISOString();
    },

    // Remove coupon
    removeCoupon: (state) => {
      state.discount = 0;
      state.appliedCoupon = undefined;
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
      state.lastUpdated = new Date().toISOString();
    },

    // Update shipping address
    updateShippingAddress: (state, action: PayloadAction<CartState['shippingAddress']>) => {
      state.shippingAddress = action.payload;
      // Recalculate shipping based on address (if needed)
      // state.shipping = calculateShippingByAddress(state.subtotal, action.payload);
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    // Sync with server (for persistence)
    syncCartSuccess: (state, action: PayloadAction<Partial<CartState>>) => {
      Object.assign(state, action.payload);
      state.isLoading = false;
    },

    syncCartFailure: (state) => {
      state.isLoading = false;
      // Could add error state here
    },

    // Move item to wishlist (removes from cart)
    moveToWishlist: (state, action: PayloadAction<{ productId: string; variant?: any }>) => {
      const { productId, variant } = action.payload;
      state.items = state.items.filter(
        item => !(item.product.id === productId && 
        JSON.stringify(item.selectedVariant) === JSON.stringify(variant))
      );

      // Recalculate totals
      state.subtotal = calculateSubtotal(state.items);
      state.tax = calculateTax(state.subtotal);
      state.shipping = calculateShipping(state.subtotal);
      state.total = calculateTotal(state.subtotal, state.tax, state.shipping, state.discount);
      state.lastUpdated = new Date().toISOString();
    },

    // Save for later (similar to move to wishlist but different UX)
    saveForLater: (state, action: PayloadAction<{ productId: string; variant?: any }>) => {
      // Implementation would be similar to moveToWishlist
      // but might have different tracking/analytics
    },

    // Set estimated delivery date
    setEstimatedDelivery: (state, action: PayloadAction<string>) => {
      state.estimatedDelivery = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
  updateShippingAddress,
  setLoading,
  syncCartSuccess,
  syncCartFailure,
  moveToWishlist,
  saveForLater,
  setEstimatedDelivery,
} = cartSlice.actions;

export default cartSlice.reducer;

// Thunks for async operations
export const syncCartWithServer = () => async (dispatch: any, getState: any) => {
  dispatch(setLoading(true));
  
  try {
    const { cart } = getState();
    // API call to sync cart with server
    const response = await fetch('/api/cart/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart }),
    });

    if (response.ok) {
      const updatedCart = await response.json();
      dispatch(syncCartSuccess(updatedCart));
    } else {
      throw new Error('Failed to sync cart');
    }
  } catch (error) {
    console.error('Cart sync failed:', error);
    dispatch(syncCartFailure());
  }
};

export const applyCouponAsync = (code: string) => async (dispatch: any) => {
  dispatch(setLoading(true));
  
  try {
    const response = await fetch('/api/coupons/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    if (response.ok) {
      const couponData = await response.json();
      dispatch(applyCoupon({
        code,
        discount: couponData.discount,
        type: couponData.type,
      }));
    } else {
      throw new Error('Invalid coupon code');
    }
  } catch (error) {
    console.error('Coupon validation failed:', error);
    // Could dispatch an error action here
  } finally {
    dispatch(setLoading(false));
  }
};