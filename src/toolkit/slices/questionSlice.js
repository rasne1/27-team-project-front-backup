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
      const questionAddData = await fetchAddQuestion(
        // TODO: jwt 기능 생길 시 사용
        // sessionStorage.getItem("jwt")
        title,
        content,
        envId,
        qnaName,
        qnaCompanyName,
        usrPkId,
        files,
      );
      if (questionAddData.error) {
        //TODO: 에러 처리
        dispatcher(null);
      }
      // else {
      //   dispatcher(null);
      // }
    };
  },
  detail(questionId) {
    return async (dispatcher) => {
      const questionDetailData = await fetchOneQuestion(questionId);
      if (questionDetailData.error) {
        //TODO: 에러 처리
        dispatcher(null);
      } else {
        dispatcher(questionAction.setQuestionDetail(questionDetailData));
      }
    };
  },
  userInfo() {
    return async (dispatcher) => {
      const questionUserInfoData = await fetchUserInfo();

      if (questionUserInfoData.error) {
        //TODO: 에러 처리
        dispatcher(null);
      } else {
        dispatcher(questionAction.setQuestionUserInfo(questionUserInfoData));
      }
    };
  },
  envList() {
    return async (dispatcher) => {
      const envListData = await fetchEnvList();

      if (envListData.error) {
        //TODO: 에러 처리
        dispatcher(null);
      } else {
        dispatcher(questionAction.setEnvList(envListData));
      }
    };
  },
  userInqList() {
    return async (dispatcher) => {
      const resultList = await fetchUserQuestionList();

      if (resultList.error) {
        alert("error");
      } else {
        dispatcher(questionAction.setUserInq(resultList));
      }
    };
  },
};
