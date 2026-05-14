import { createSlice } from "@reduxjs/toolkit";
import { fetchParticipantList } from "../../https/survey/surveyFetch";

export const surveySlice = createSlice({
  name: "surveySlice",
  initialState: {
    surveyList: [],
    selectedSurveyId: null,
    participants: [],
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
    setParticipants: (state, action) => {
      state.participants = action.payload;
    },
  },
});

export const surveyActions = surveySlice.actions;

export const surveyThunks = {
  getParticipantList() {
    return async (dispatcher) => {
      const participantList = await fetchParticipantList();

      dispatcher(surveyActions.setParticipants(participantList.body));

      if (participantList.errors) {
        alert(participantList.errors);
      }
    };
  },
};

export default surveySlice.reducer;
