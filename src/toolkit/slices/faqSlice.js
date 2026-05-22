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
    pagination: {
      currentPage: 1,
      pageSize: 10,
      totalCount: 0,
      totalPages: 0,
      startRow: 0,
      hasPrevPage: false,
      hasNextPage: false,
    },
  },

  reducers: {
    refresh: (store, action) => {
      store.faqList = action.payload.list;
      store.pagination = action.payload.pagination;
    },
    refreshQna: (store, action) => {
      store.qnaList = action.payload;
      store.pagination = action.payload;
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
  refresh(envId, currentPage, pageSize) {
    return async (dispatcher) => {
      const list = await fetchFaqByCategoryId(envId, currentPage, pageSize);

      dispatcher(faqActions.refresh(list));
    };
  },

  refreshAdmin(envId) {
    return async (dispatcher) => {
      const list = await fetchFaqAdminList(envId);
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

  questionsList(searchOption, currentPage, pageSize) {
    return async (dispatcher) => {
      const qnaList = await fetchQuestionsList({
        ...searchOption,
        currentPage,
        pageSize,
      });

      if (qnaList.error) {
        dispatcher(faqActions.error(qnaList.error));
        return;
      }
      dispatcher(faqActions.refreshQna(qnaList));
    };
  },

  categoryList(envParentId) {
    return async (dispatcher) => {
      const categoryList = await fetchCategoryList(envParentId);
      dispatcher(faqActions.viewCategoryList(categoryList));
    };
  },
  addCategory(category) {
    return async (dispatcher) => {
      const result = await fetchAddCategory(category);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
      } else {
        dispatcher(faqThunks.categoryList(category.envParentId));
      }
    };
  },
  deleteCategory(envId, envParentId) {
    return async (dispatcher) => {
      const result = await fetchDeleteCategory(envId, envParentId);

      if (!result.success) {
        alert("최소 한개의 분야는 있어야 합니다.");
        return;
      }
      dispatcher(faqThunks.categoryList(envParentId));
    };
  },
};
