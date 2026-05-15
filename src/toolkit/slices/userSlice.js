import {createSlice} from "@reduxjs/toolkit";
import {userFetch} from "../../https/user/userFetch";

export const userSlice = createSlice({
  name: "userSlice",
  initialState: {
    users: [],
    token: "",
    pagination: {
      currentPage: 1,
      pageSize: 10,
      totalCount: 0,
      totalPages: 0,
      startRow: 0,
      hasPrevPage: false,
      hasNextPage: false,
    },
  },
  reducers: {
    setUsers: (state, action) => {
      const payload = action.payload ?? {};
      state.users = Array.isArray(payload.users) ? payload.users : [];
      state.pagination = { ...state.pagination, ...(payload.pagination ?? {}) };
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

