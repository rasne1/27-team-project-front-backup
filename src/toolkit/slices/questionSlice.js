import { createSlice } from "@reduxjs/toolkit";

export const questionSlice = createSlice({
  name: "question-slice",
  initialState: {
    questionList: [],
  },
  reducers: {
    setQuestionList(state, action) {
      state.questionList = action.payload;
    },
  },
});

export const questionAction = questionSlice.actions;
