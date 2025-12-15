import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface FilterState {
  searchQuery: string;
}

const initialState: FilterState = {
  searchQuery: "", // По умолчанию поиск пуст
};

export const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    // Можно добавить action для очистки, если нужно
    clearFilter: (state) => {
      state.searchQuery = "";
    },
  },
});

export const { setSearchQuery, clearFilter } = filterSlice.actions;
export default filterSlice.reducer;
