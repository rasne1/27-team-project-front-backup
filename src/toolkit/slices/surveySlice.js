import { createSlice } from "@reduxjs/toolkit";
import {
  fetchParticipantList,
  fetchSendSurveyEmail,
  fetchSurveyDetail,
  fetchSurveyQuestions,
  surveyFetch,
  fetchSurveyStat,
  fetchSurveyTextAnswer,
  fetchSurveyPreviewStat,
  fetchSurveyPreviewTextAnswer,
  fetchSurveyPreviewParticipation,
  fetchUpdateSurveyStatus,
  fetchSaveSurvey,
  fetchDeleteSurvey,
  fetchMemberSurveyList,
  fetchCancelSurveyTarget,
  fetchStartTargetSurvey,
  fetchAllUsers,
  fetchSurveyCompareStat,
  createSurveyTargets,
  fetchSurveyCompareTextAnswer,
} from "../../https/survey/surveyFetch";
import { fetchWrapper } from "../../component/login/utils/fetchWrapper";
import { userFetch } from "../../https/user/userFetch";

export const surveySlice = createSlice({
  name: "surveySlice",
  initialState: {
    surveys: [],
    surveyList: [],
    pagination: {
      currentPage: 1,
      pageSize: 10,
      startRow: 0,
      startPage: 1,
      endPage: 1,
      hasPrevPage: false,
      hasNextPage: false,
      copySurveyId: null,
    },
    selectedSurveyId: null,
    participants: [],
    surveyDetail: null,
    surveyQuestions: [],
    surveyStat: [],
    surveyTextAnswer: [],
    surveyPreviewParticipation: {},
    memberSurveyList: [],
    memberSurveyCount: 0,
    allUsers: [],
    surveyCompareStat1: [],
    surveyCompareStat2: [],
    allSurveys: [],
    surveyCompareTextAnswer1: [],
    surveyCompareTextAnswer2: [],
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
    setSurveys: (state, action) => {
      state.surveys = action.payload;
    },
    setPagination: (state, action) => {
      state.pagination = action.payload;
    },
    setSurveyQuestions: (state, action) => {
      state.surveyQuestions = action.payload;
    },
    setSurveyStat: (state, action) => {
      state.surveyStat = action.payload;
    },
    setSurveyTextAnswer: (state, action) => {
      state.surveyTextAnswer = action.payload;
    },
    setSurveyPreviewParticipation: (state, action) => {
      state.surveyPreviewParticipation = action.payload;
    },
    updateSurveyStatusById: (state, action) => {
      const { svId, svStatus } = action.payload;
      state.surveys = state.surveys.map((survey) =>
        survey.svId === svId ? { ...survey, svStatus } : survey,
      );
    },
    updateSurveyDetailStatus: (state, action) => {
      if (state.surveyDetail) {
        state.surveyDetail.svStatus = action.payload;
      }
    },
    setCopySurveyId: (state, action) => {
      state.copySurveyId = action.payload;
    },
    deleteSurveyFromList: (state, action) => {
      state.surveys = state.surveys.filter((s) => s.svId !== action.payload);
    },
    setMemberSurveyList: (state, action) => {
      state.memberSurveyList = action.payload.result ?? [];
      state.memberSurveyCount = action.payload.count ?? 0;
    },
    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },
    setSurveyCompareStat1: (state, action) => {
      state.surveyCompareStat1 = action.payload;
    },
    setSurveyCompareStat2: (state, action) => {
      state.surveyCompareStat2 = action.payload;
    },
    setAllSurveys: (state, action) => {
      state.allSurveys = action.payload;
    },
    setSurveyCompareTextAnswer1: (state, action) => {
      state.surveyCompareTextAnswer1 = action.payload;
    },
    setSurveyCompareTextAnswer2: (state, action) => {
      state.surveyCompareTextAnswer2 = action.payload;
    },
  },
});

export const surveyActions = surveySlice.actions;

export const surveyThunks = {
  getParticipantList(svId) {
    return async (dispatcher) => {
      const participantList = await fetchParticipantList(svId);
      dispatcher(surveyActions.setParticipants(participantList.result));
      if (participantList.errors) {
        alert(participantList.errors);
      }
    };
  },
  getSurveyDetail(surveyId) {
    return async (dispatcher) => {
      const response = await fetchSurveyDetail(surveyId);
      dispatcher(surveyActions.setSurveyDetail(response));
      if (response.errors) {
        alert(response.errors);
      }
    };
  },
  sendSurveyEmail({ svId, userIds }) {
    return async (dispatcher) => {
      const result = await fetchSendSurveyEmail(svId, userIds, false);
      if (result.errors) {
        alert(result.errors);
        return;
      }
      console.log("이메일 발송 완료");
    };
  },
  refresh(searchKeyword) {
    return async (dispatcher) => {
      const response = await surveyFetch(searchKeyword);
      dispatcher(
        surveyActions.setSurveys(
          response.body.surveys?.result ?? response.body.surveys ?? [],
        ),
      );
      dispatcher(surveyActions.setPagination(response.body.pagination));
      if (response.errors) {
        alert(response.errors);
      }
    };
  },
  getSurveyQuestions(svId) {
    return async (dispatcher) => {
      const questions = await fetchSurveyQuestions(svId);
      dispatcher(surveyActions.setSurveyQuestions(questions.result));
    };
  },
  getSurveyStat(svId) {
    return async (dispatcher) => {
      const result = await fetchSurveyStat(svId);
      dispatcher(surveyActions.setSurveyStat(result.result));
    };
  },
  getSurveyTextAnswer(svid) {
    return async (dispatcher) => {
      const response = await fetchSurveyTextAnswer(svid);
      dispatcher(surveyActions.setSurveyTextAnswer(response.result));
    };
  },

  getSurveyPreviewStat(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyPreviewStat(svId);

      dispatcher(surveyActions.setSurveyStat(response.result ?? response));
    };
  },

  getSurveyPreviewTextAnswer(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyPreviewTextAnswer(svId);

      dispatcher(
        surveyActions.setSurveyTextAnswer(response.result ?? response),
      );
    };
  },

  getSurveyPreviewParticipation(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyPreviewParticipation(svId);

      dispatcher(
        surveyActions.setSurveyPreviewParticipation(
          response.result ?? response,
        ),
      );
    };
  },
  updateSurveyStatus(svId, svStatus) {
    return async (dispatcher) => {
      const result = await fetchUpdateSurveyStatus(svId, svStatus);
      if (result?.result) {
        dispatcher(surveyActions.updateSurveyDetailStatus(svStatus));
        dispatcher(surveyActions.updateSurveyStatusById({ svId, svStatus }));
      }
    };
  },
  deleteSurvey(svId) {
    return async (dispatcher) => {
      const result = await fetchDeleteSurvey(svId);
      if (result?.result) {
        dispatcher(surveyActions.deleteSurveyFromList(svId));
        dispatcher(surveyActions.selectSurvey(null));
        dispatcher(surveyActions.setSurveyDetail(null));
      }
    };
  },

  getSurveyCompareStat1(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyCompareStat(svId);
      dispatcher(
        surveyActions.setSurveyCompareStat1(
          Array.isArray(response) ? response : (response.result ?? []),
        ),
      );
    };
  },

  getSurveyCompareStat2(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyCompareStat(svId);
      dispatcher(
        surveyActions.setSurveyCompareStat2(
          Array.isArray(response) ? response : (response.result ?? []),
        ),
      );
    };
  },

  saveSurvey(surveyData) {
    return async (dispatcher) => {
      const result = await fetchSaveSurvey(surveyData);
      if (result.surveyId) {
        dispatcher(surveyActions.setSelectedSurveyId(result.surveyId));
      }
      if (result.errors) {
        alert(result.errors);
      }
      console.log("저장 완료:", result);
    };
  },
  getMemberSurveyList(searchParams) {
    return async (dispatcher) => {
      const response = await fetchMemberSurveyList(searchParams);
      dispatcher(
        surveyActions.setMemberSurveyList(response ?? { result: [], count: 0 }),
      );
    };
  },
  cancelSurveyTarget(svId) {
    return async (dispatcher) => {
      const result = await fetchCancelSurveyTarget(svId);
      return result;
    };
  },

  getAllUsers(params) {
    return async (dispatcher) => {
      const response = await fetchAllUsers(params);
      const users = Array.isArray(response)
        ? response
        : (response?.users ?? []);
      dispatcher(surveyActions.setAllUsers(users));
    };
  },
  startTargetSurvey(svId, userIds) {
    return async (dispatcher) => {
      const requestVO = {
        svId,
        userIds,
        svStatus: "2",
        targetCount: userIds.length,
      };
      const result = await fetchStartTargetSurvey(svId, requestVO);
      if (result) {
        dispatcher(
          surveyActions.updateSurveyStatusById({ svId, svStatus: "2" }),
        );
        dispatcher(surveyActions.updateSurveyDetailStatus("2"));
      }
      return result;
    };
  },
  registerSurveyTargets({ svId, targetUsers }) {
    return async (dispatcher) => {
      try {
        const requestVO = { svId, targetUsers };
        const result = await createSurveyTargets(requestVO);
        return result.result;
      } catch (error) {
        console.error(error);
        throw error;
      }
    };
  },

  getAllSurveys() {
    return async (dispatcher) => {
      const response = await fetchWrapper.get(
        `http://${window.location.hostname}:8080/api/surveys?currentPage=1&pageSize=999`,
      );
      console.log("getAllSurveys response:", response);
      dispatcher(surveyActions.setAllSurveys(response.result?.result ?? []));
    };
  },
  getSurveyCompareTextAnswer1(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyCompareTextAnswer(svId);
      dispatcher(
        surveyActions.setSurveyCompareTextAnswer1(
          Array.isArray(response) ? response : (response.result ?? []),
        ),
      );
    };
  },
  getSurveyCompareTextAnswer2(svId) {
    return async (dispatcher) => {
      const response = await fetchSurveyCompareTextAnswer(svId);
      dispatcher(
        surveyActions.setSurveyCompareTextAnswer2(
          Array.isArray(response) ? response : (response.result ?? []),
        ),
      );
    };
  },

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
