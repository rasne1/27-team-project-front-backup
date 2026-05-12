import { createSlice } from "@reduxjs/toolkit";
import fetchUser from "../../http/user/fetchUser";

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
  refresh() {
    return async (dispatcher) => {
      const userList = await fetchUser();

      dispatcher(userActions.setUsers(userList.body));

      if (userList.errors) {
        alert(userList.errors);
      }
    };
  },
};
