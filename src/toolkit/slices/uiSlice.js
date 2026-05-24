import { createSlice } from "@reduxjs/toolkit";

export const uiSlice = createSlice({
  name: "uiSlice",
  initialState: {
    asideToggle: false,
    menu: [
      { id: "01", name: "menu", parentId: "" },

      { id: "0101", name: "설문", parentId: "01" },
      { id: "0102", name: "안내", parentId: "01" },
      { id: "0103", name: "계정 관리", parentId: "01" },
      { id: "0104", name: "환경변수", parentId: "01" },

      { id: "010101", name: "설문 등록", parentId: "0101" },
      { id: "010102", name: "설문 결과", parentId: "0101" },
      { id: "010103", name: "설문 통계", parentId: "0101" },

      { id: "010203", name: "관리자 등록", parentId: "0103" },
      { id: "010201", name: "사용자 계정 관리", parentId: "0103" },
      { id: "010202", name: "관리자 계정 관리", parentId: "0103" },

      { id: "010301", name: "공지사항", parentId: "0102" },
      { id: "010301", name: "자주묻는 질문", parentId: "0102" },
      { id: "010301", name: "1대1 문의", parentId: "0102" },
      { id: "010301", name: "불편 사항 신고", parentId: "0102" },
    ],
  },
  reducers: {
    changeAsideToggle(state) {
      state.asideToggle = !state.asideToggle;
    },
  },
});

export const uiActions = uiSlice.actions;
