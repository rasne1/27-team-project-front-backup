import { createSlice } from "@reduxjs/toolkit";

export const uiSlice = createSlice({
  name: "uiSlice",
  initialState: {
    asideToggle: false,
    menu: [],
  },
  reducers: {
    changeAsideToggle(state) {
      state.asideToggle = !state.asideToggle;
    },
    setMenu(state, action) {
      state.menu = action.payload;
    },
  },
});

export const uiActions = uiSlice.actions;
