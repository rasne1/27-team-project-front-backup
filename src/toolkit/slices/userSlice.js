import { createSlice } from "@reduxjs/toolkit";
import { userFetch } from "../../http/user/userFetch";

export const userSlice = createSlice({
  name: "userSlice",
  initialState: {
    users: [],
  },
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
  },
});

export const userActions = userSlice.actions;

export const userThunks = {
  refresh(searchKeyword) {
    return async (dispatcher) => {
      const userList = await userFetch(searchKeyword);

      dispatcher(userActions.setUsers(userList.body));

      if (userList.errors) {
        alert(userList.errors);
      }
    };
  },
};
