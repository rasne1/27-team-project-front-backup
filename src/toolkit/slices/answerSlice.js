import { createSlice } from "@reduxjs/toolkit";
import { fetchAddAnswer } from "../../https/answer/answerFetch";

export const answerSlice = createSlice({
  name: "answer-slice",
  initialState: {
    answerList: [],
  },
  reducers: {
    setAnswerList(state, action) {
      state.answerList = action.payload;
    },
    addAnswer(state, action) {
      state.answerList.push(action.payload);
    },
  },
});

export const answerAction = answerSlice.actions;

export const answerThunk = {
  write(questionId, content, files, topAnsId) {
    return async (dispatcher) => {
      const answerAddData = await fetchAddAnswer(
        // TODO: jwt 기능 생길 시 사용
        // sessionStorage.getItem("jwt")
        questionId,
        content,
        files,
        topAnsId,
      );
      if (answerAddData.error || answerAddData.result === false) {
        alert(
          answerAddData.error ||
            "답변 등록에 실패했습니다. 잠시 후 다시 시도해주세요.",
        );
        return false;
      }
      if (answerAddData) {
        dispatcher(answerAction.addAnswer(answerAddData));
        return true;
      }
    };
  },
};
