import { createSlice } from "@reduxjs/toolkit";
import { historyFetch } from "../../https/downloadHistory/downloadHistoryFetch";

export const downloadhistorySlice = createSlice({
  name: "downloadhistorySlice",

  initialState: {
    history: [],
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
    setHistory: (state, action) => {
      const payload = action.payload ?? {};

      state.history = Array.isArray(payload.history) ? payload.history : [];

      state.pagination = {
        ...state.pagination,
        ...(payload.pagination ?? {}),
      };
    },
  },
});

export const historyActions = downloadhistorySlice.actions;

export const historyThunks = {
  refresh(searchKeyword) {
    return async (dispatcher) => {
      const historyList = await historyFetch(searchKeyword);

      dispatcher(historyActions.setHistory(historyList.body));

      if (historyList.errors) {
        alert(historyList.errors);
      }
    };
  },
};
