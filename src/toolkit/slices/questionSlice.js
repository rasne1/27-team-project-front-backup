import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAddQuestion,
  fetchEnvList,
  fetchOneQuestion,
  fetchUserInfo,
  fetchUserQuestionList,
} from "../../https/question/questionFetch";

export const questionSlice = createSlice({
  name: "question-slice",
  initialState: {
    questionList: [],
    questionDetail: null,
    questionUserInfo: null,
    envList: [],
    questionUserInq: [],
  },
  reducers: {
    setQuestionList(state, action) {
      state.questionList = action.payload;
    },
    setQuestionDetail(state, action) {
      state.questionDetail = action.payload;
    },
    setQuestionUserInfo(state, action) {
      state.questionUserInfo = action.payload;
    },
    setEnvList(state, action) {
      state.envList = action.payload;
    },
    setUserInq(state, action) {
      state.questionUserInq = action.payload;
    },
  },
});

export const questionAction = questionSlice.actions;

export const questionThunk = {
  write(title, content, envId, qnaName, qnaCompanyName, usrPkId, files) {
    return async (dispatcher) => {
      try {
        const questionAddData = await fetchAddQuestion(
          title,
          content,
          envId,
          qnaName,
          qnaCompanyName,
          usrPkId,
          files,
        );
        return true;
      } catch (error) {
        const errorMessage =
          error.response?.message || "문의 등록에 실패했습니다.";
        alert(`${errorMessage}`);

        return false;
      }
    };
  },

  detail(questionId) {
    return async (dispatcher) => {
      try {
        const questionDetailData = await fetchOneQuestion(questionId);
        dispatcher(questionAction.setQuestionDetail(questionDetailData));
      } catch (error) {
        const errorMessage =
          error.response?.message || "데이터를 불러오는 데 실패했습니다.";
        alert(`${errorMessage}`);
        dispatcher(questionAction.setQuestionDetail(null));
      }
    };
  },

  userInfo() {
    return async (dispatcher) => {
      try {
        const questionUserInfoData = await fetchUserInfo();
        dispatcher(questionAction.setQuestionUserInfo(questionUserInfoData));
      } catch (error) {
        const errorMessage =
          error.response?.message || "유저 정보를 불러오는 데 실패했습니다.";
        alert(`${errorMessage}`);
        dispatcher(questionAction.setQuestionUserInfo(null));
      }
    };
  },

  envList() {
    return async (dispatcher) => {
      try {
        const envListData = await fetchEnvList();
        dispatcher(questionAction.setEnvList(envListData));
      } catch (error) {
        const errorMessage =
          error.response?.message || "환경 목록을 불러오는 데 실패했습니다.";
        alert(`${errorMessage}`);
        dispatcher(questionAction.setEnvList([]));
      }
    };
  },

  userInqList() {
    return async (dispatcher) => {
      try {
        const resultList = await fetchUserQuestionList();
        dispatcher(questionAction.setUserInq(resultList));
      } catch (error) {
        const errorMessage =
          error.response?.message || "문의 내역을 불러오는 데 실패했습니다.";
        alert(`${errorMessage}`);
      }
    };
  },
};
