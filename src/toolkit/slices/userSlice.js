import { createSlice } from "@reduxjs/toolkit";
import { fetchUser, fetchUserInfo } from "../../http/user/fetchUser";

export const userSlice = createSlice({
  name: "userSlice",
  initialState: {
    users: [],
    user: null,
  },
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const userActions = userSlice.actions;

export const userThunks = {
  refresh(searchKeyword) {
    return async (dispatcher) => {
      const userList = await fetchUser(searchKeyword);

      dispatcher(userActions.setUsers(userList.body));

      if (userList.errors) {
        alert(userList.errors);
      }
    };
  },

  refreshUserInfo(usrId) {
    return async (dispatcher) => {
      const userInfo = await fetchUserInfo(usrId);

      dispatcher(userActions.setUser(userInfo.body));

      if (userInfo.errors) {
        alert(userInfo.errors);
      }
    };
  },
};
