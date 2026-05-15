import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAddFaq,
  fetchCategoryList,
  fetchDeleteFaq,
  fetchFaqAdminList,
  fetchFaqByCategoryId,
  fetchQuestionsList,
  fetchRegisterFaq,
  fetchUpdateFaq,
} from "../../https/faq/faqfetch";

export const faqSlice = createSlice({
  name: "faqSlice",

  initialState: {
    categoryList: [],
    faqList: [],
    adminFaqList: [],
    error: null,
    qnaList: [],
  },

  reducers: {
    refresh: (store, action) => {
      store.faqList = action.payload;
    },
    refreshQna: (store, action) => {
      store.qnaList = action.payload;
    },
    refreshAdmin: (store, action) => {
      store.adminFaqList = action.payload;
    },
    viewCategoryList: (store, action) => {
      store.categoryList = action.payload;
    },
    addCategory: (store, action) => {
      store.categoryList.push(action.payload);
    },
    error: (store, action) => {
      store.error = action.payload;
    },
  },
});

export const faqActions = faqSlice.actions;

export const faqThunks = {
  refresh(envId) {
    return async (dispatcher) => {
      const list = await fetchFaqByCategoryId(envId);

      dispatcher(faqActions.refresh(list));
    };
  },

  refreshAdmin(envId) {
    return async (dispatcher) => {
      const list = await fetchFaqAdminList(envId);
      console.log(list);
      console.log(Array.isArray(list));
      dispatcher(faqActions.refreshAdmin(list));
    };
  },
  registerFaq(faqId, envId) {
    return async (dispatcher) => {
      await fetchRegisterFaq(faqId);
      dispatcher(faqThunks.refreshAdmin(envId));
      dispatcher(faqThunks.refresh(envId));
    };
  },
  addFaq(envId, fqQuestion, fqAnswer) {
    return async (dispatcher) => {
      const result = await fetchAddFaq(envId, fqQuestion, fqAnswer);

      if (result.error) {
        dispatcher(faqActions.error(result.error));
      } else {
        dispatcher(faqThunks.refresh(envId));
        dispatcher(faqThunks.refreshAdmin(envId));
      }
    };
  },

  updateFaq(fqId, envId, fqQuestion, fqAnswer) {
    return async (dispatcher) => {
      const result = await fetchUpdateFaq(fqId, envId, fqQuestion, fqAnswer);

      if (result.error) {
        dispatcher(faqActions.error(result.error));
      } else {
        dispatcher(faqThunks.refresh(envId));
        dispatcher(faqThunks.refreshAdmin(envId));
      }
    };
  },

  deleteFaq(fqId, envId) {
    return async (dispatcher) => {
      await fetchDeleteFaq(fqId);
      dispatcher(faqThunks.refreshAdmin(envId));
      dispatcher(faqThunks.refresh(envId));
    };
  },

  questionsList() {
    return async (dispatcher) => {
      const qnaList = await fetchQuestionsList();
      console.log(qnaList);
      dispatcher(faqActions.refreshQna(qnaList));
    };
  },

  categoryList() {
    return async (dispatcher) => {
      const categoryList = await fetchCategoryList();
      dispatcher(faqActions.viewCategoryList(categoryList));
    };
  },
};
