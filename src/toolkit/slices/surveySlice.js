import { createSlice } from "@reduxjs/toolkit";
import {
  fetchParticipantList,
  fetchSendSurveyEmail,
  fetchSurveyDetail,
  // fetchSaveSurvey,
  // fetchUpdateSurvey,
} from "../../https/survey/surveyFetch";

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
    setSurveyDetail: (state, action) => {
      state.surveyDetail = action.payload;
    },
    // setSelectedSurveyId: (state, action) => {
    //   state.selectedSurveyId = action.payload;
    // },
  },
});

export const surveyActions = surveySlice.actions;

export const surveyThunks = {
  getParticipantList() {
    return async (dispatcher) => {
      const participantList = await fetchParticipantList();
      console.log("fetchParticipantList 결과:", participantList);
      dispatcher(surveyActions.setParticipants(participantList));

      if (participantList.errors) {
        alert(participantList.errors);
      }
    };
  },
  getSurveyDetail(surveyId) {
    return async (dispatcher) => {
      const response = await fetchSurveyDetail(surveyId);
      const surveyDetail = response.result;
      dispatcher(surveyActions.setSurveyDetail(surveyDetail));
      if (response.errors) {
        alert(response.errors);
      }
    };
  },
  sendSurveyEmail(svId, sendToAll = true) {
    return async (dispatcher) => {
      const result = await fetchSendSurveyEmail(svId, sendToAll);
      if (result.errors) {
        alert(result.errors);
      }
      console.log("이메일 발송 완료:", result);
    };
  },

  // saveSurvey(surveyData) {
  //   return async (dispatcher) => {
  //     const result = await fetchSaveSurvey(surveyData);
  //     if (result.surveyId) {
  //       dispatcher(surveyActions.setSelectedSurveyId(result.surveyId));
  //     }
  //     if (result.errors) {
  //       alert(result.errors);
  //     }
  //     console.log("저장 완료:", result);
  //   };
  // },

  // updateSurvey(surveyId, surveyData) {
  //   return async (dispatcher) => {
  //     const result = await fetchUpdateSurvey(surveyId, surveyData);
  //     dispatcher(surveyActions.setSurveyDetail(result));
  //     if (result.errors) {
  //       alert(result.errors);
  //     }
  //     console.log("수정 완료:", result);
  //   };
  // },
};

export default surveySlice.reducer;
