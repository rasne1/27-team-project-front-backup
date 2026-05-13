import { createSlice } from "@reduxjs/toolkit";

export const surveySlice = createSlice({
  name: "surveySlice",
  initialState: {
    surveyList: [],
    selectedSurveyId: null,
  },
  reducers: {
    addSurvey: (state, action) => {
      state.surveyList.push(action.payload);
    },
    updateSurveyStatus: (state, action) => {
      state.surveyList = action.payload;
    },
    selectSurvey: (state, action) => {
      state.selectedSurveyId = action.payload;
    },
  },
});

export const surveyActions = surveySlice.actions;
