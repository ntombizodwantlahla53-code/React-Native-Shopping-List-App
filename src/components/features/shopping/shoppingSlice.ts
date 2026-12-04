import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
}
interface ShoppingState {
  items: ShoppingItem[];
  errorMessage: string;
}
const initialState: ShoppingState = {
  items: [],
  errorMessage: "",
};
const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ShoppingItem>) => {
      state.items.push(action.payload);
    },
    editItem: (state, action: PayloadAction<ShoppingItem>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );
      if (item) {
        item.purchased = !item.purchased;
      }
    },
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },
    setErrorMessage: (state, action: PayloadAction<string>) => {
      state.errorMessage = action.payload;
    },
  },
});
export const {addItem,editItem,deleteItem,togglePurchased,setItems,setErrorMessage,} = shoppingSlice.actions;
export default shoppingSlice.reducer;