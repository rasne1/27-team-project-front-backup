import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAddCategory,
  fetchAddFaq,
  fetchCategoryList,
  fetchDeleteCategory,
  fetchDeleteFaq,
  fetchFaqAdminList,
  fetchFaqByCategoryId,
  fetchFindAllList,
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
    allFaqList: [],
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
    refreshAllList: (store, action) => {
      store.allFaqList = action.payload;
    },
    viewCategoryList: (store, action) => {
      store.categoryList = action.payload;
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

  refreshAllList() {
    return async (dispatcher) => {
      const list = await fetchFindAllList();
      dispatcher(faqActions.refreshAllList(list));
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
      console.log("category thunk");
      console.log("category thunk start");
      const categoryList = await fetchCategoryList();
      console.log(categoryList);
      dispatcher(faqActions.viewCategoryList(categoryList));
    };
  },
  addCategory(category) {
    return async (dispatcher) => {
      const result = await fetchAddCategory(category);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
      } else {
        dispatcher(faqThunks.categoryList());
      }
    };
  },
  deleteCategory(envId) {
    return async (dispatcher) => {
      const result = await fetchDeleteCategory(envId);

      if (!result.success) {
        alert(result.message);
        return;
      }

      dispatcher(faqThunks.categoryList());
    };
  },
};
