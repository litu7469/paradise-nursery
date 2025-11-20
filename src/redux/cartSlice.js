// src/redux/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of cart items
  totalQuantity: 0,
  totalCost: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart (initial quantity = 1)
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: 1,
          subtotal: newItem.price
        });
      }
      
      state.totalQuantity++;
      state.totalCost += newItem.price;
    },

    // Remove item completely from cart
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalCost -= existingItem.subtotal;
        state.items = state.items.filter(item => item.id !== id);
      }
    },

    // Increment quantity of an item
    incrementQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        existingItem.quantity++;
        existingItem.subtotal = existingItem.price * existingItem.quantity;
        state.totalQuantity++;
        state.totalCost += existingItem.price;
      }
    },

    // Decrement quantity of an item
    decrementQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        if (existingItem.quantity === 1) {
          // Remove item if quantity becomes 0
          state.totalQuantity--;
          state.totalCost -= existingItem.price;
          state.items = state.items.filter(item => item.id !== id);
        } else {
          existingItem.quantity--;
          existingItem.subtotal = existingItem.price * existingItem.quantity;
          state.totalQuantity--;
          state.totalCost -= existingItem.price;
        }
      }
    }
  }
});

export const { 
  addToCart, 
  removeFromCart, 
  incrementQuantity, 
  decrementQuantity 
} = cartSlice.actions;

export default cartSlice.reducer;