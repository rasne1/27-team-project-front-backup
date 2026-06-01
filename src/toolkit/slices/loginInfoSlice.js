import { createSlice } from "@reduxjs/toolkit";

export const loginInfoSlice = createSlice({
  name: "loginInfoSlice",
  initialState: {
    user: "",
    token: "",
  },
  reducers: {
    setUserInfo: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    clearLoginInfo: (state) => {
      state.user = "";
      state.token = null;
    },
  },
});

export const loginInfoActions = loginInfoSlice.actions;
