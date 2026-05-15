import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAddQuestion,
  fetchOneQuestion,
} from "../../https/question/questionFetch";

export const questionSlice = createSlice({
  name: "question-slice",
  initialState: {
    questionList: [],
    questionDetail: null,
  },
  reducers: {
    setQuestionList(state, action) {
      state.questionList = action.payload;
    },
    setQuestionDetail(state, action) {
      state.questionDetail = action.payload;
    },
  },
});

export const questionAction = questionSlice.actions;

export const questionThunk = {
  write(subject, content, envName, files) {
    return async (dispatcher) => {
      const questionAddData = await fetchAddQuestion(
        // TODO: jwt 기능 생길 시 사용
        // sessionStorage.getItem("jwt")
        subject,
        content,
        envName,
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
};
