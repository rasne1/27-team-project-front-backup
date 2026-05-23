import { createSlice } from "@reduxjs/toolkit";

export const loginPageSlice = createSlice({
  name: "login-slice",
  initialState: {
    isOpen: false, // 디폴트는 닫힘
    view: null,
    // 일반 사용자 : LOGIN, FIND_ID, FIND_PW, SIGN_UP
    // 관리자 : ADMIN_LOGIN, ADMIN_FIND_ID, ADMIN_FIND_PW
    // 결과창 : NOT_FOUND_USER, FOUND_ID, FOUND_PWD
    tempData: null,
  },
  reducers: {
    openModal: (state, action) => {
      state.isOpen = true;
      state.view = action.payload || "LOGIN";
    },
    closeModal: (state) => {
      state.isOpen = false;
      state.view = "LOGIN";
    },
    changeView: (state, action) => {
      state.view = action.payload;
    },
    changeViewWithData: (state, action) => {
      state.view = action.payload.view;
      state.tempData = action.payload.data;
    },
  },
});

export const loginPageActions = loginPageSlice.actions;
