import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import { Product, CartItem } from './cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type { Product, CartItem };
