import { createSlice } from "@reduxjs/toolkit";
import { surveyFetch } from "../../https/survey/surveyFetch";

export const surveySlice = createSlice({
  name: "surveySlice",
  initialState: {
    surveys: [],
    pagination: { currentPage: 1, pageSize: 10, startRow: 0 },
  },
  reducers: {
    setSurveys: (state, action) => {
      const payload = action.payload ?? {};
      state.surveys = Array.isArray(payload.surveys) ? payload.surveys : [];
      state.pagination = { ...state.pagination, ...(payload.pagination ?? {}) };
    },
  },
});

export const surveyActions = surveySlice.actions;

export const surveyThunks = {
  refresh(searchKeyword) {
    return async (dispatcher) => {
      const surveyList = await surveyFetch(searchKeyword);

      dispatcher(surveyActions.setSurveys(surveyList.body));

      if (surveyList.errors) {
        alert(surveyList.errors);
      }
    };
  },
};
