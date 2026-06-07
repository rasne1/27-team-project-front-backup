import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAddCategory,
  fetchAddFaq,
  fetchCategoryList,
  fetchDeleteAllFaq,
  fetchDeleteCategory,
  fetchDeleteFaq,
  fetchFaqAdminAllList,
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
    adminAllFaqList: [],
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
      store.qnaList = action.payload.list;
      store.pagination = action.payload.pagination;
    },
    refreshAdmin: (store, action) => {
      store.adminFaqList = action.payload.list;
      store.pagination = action.payload.pagination;
    },
    refreshAdminAllList: (store, action) => {
      store.adminAllFaqList = action.payload;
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
      const result = await fetchFaqByCategoryId(envId, currentPage, pageSize);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqActions.refresh(result));
    };
  },

  refreshAdmin(envId, currentPage, pageSize) {
    return async (dispatcher) => {
      const result = await fetchFaqAdminList(envId, currentPage, pageSize);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqActions.refreshAdmin(result));
    };
  },
  refreshAdminAllList(envId) {
    return async (dispatcher) => {
      const result = await fetchFaqAdminAllList(envId);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }

      dispatcher(faqActions.refreshAdminAllList(result));
    };
  },

  refreshAllList() {
    return async (dispatcher) => {
      const result = await fetchFindAllList();
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqActions.refreshAllList(result));
    };
  },

  registerFaq(faqId, envId, currentPage) {
    return async (dispatcher) => {
      const result = await fetchRegisterFaq(faqId);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqThunks.refreshAdmin(envId, currentPage, 10));
    };
  },
  addFaq(envId, fqQuestion, fqAnswer) {
    return async (dispatcher) => {
      const result = await fetchAddFaq(envId, fqQuestion, fqAnswer);

      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqThunks.refresh(envId, 1, 10));
      dispatcher(faqThunks.refreshAdmin(envId, 1, 10));
      dispatcher(faqThunks.refreshAdminAllList(envId));
    };
  },

  updateFaq(fqId, envId, fqQuestion, fqAnswer) {
    return async (dispatcher) => {
      const result = await fetchUpdateFaq(fqId, envId, fqQuestion, fqAnswer);

      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqThunks.refresh(envId, 1, 10));
      dispatcher(faqThunks.refreshAdmin(envId, 1, 10));
    };
  },

  deleteFaq(fqId, envId) {
    return async (dispatcher) => {
      const result = await fetchDeleteFaq(fqId);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqThunks.refreshAdmin(envId, 1, 10));
      dispatcher(faqThunks.refresh(envId, 1, 10));
    };
  },

  deleteAllFaq(envId) {
    return async (dispatcher) => {
      const result = await fetchDeleteAllFaq(envId);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqThunks.refreshAdmin(envId, 1, 10));
      dispatcher(faqThunks.refresh(envId, 1, 10));
    };
  },

  questionsList(searchOption, currentPage, pageSize) {
    return async (dispatcher) => {
      const result = await fetchQuestionsList({
        ...searchOption,
        currentPage,
        pageSize,
      });

      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqActions.refreshQna(result));
    };
  },

  categoryList(envParentId) {
    return async (dispatcher) => {
      const result = await fetchCategoryList(envParentId);
      console.log(result);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }
      dispatcher(faqActions.viewCategoryList(result));
    };
  },
  addCategory(category) {
    return async (dispatcher) => {
      const result = await fetchAddCategory(category);
      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }

      dispatcher(faqThunks.categoryList(category.envParentId));
    };
  },
  deleteCategory(envId, envParentId) {
    return async (dispatcher) => {
      const result = await fetchDeleteCategory(envId, envParentId);

      if (result.error) {
        dispatcher(faqActions.error(result.error));
        return;
      }

      dispatcher(faqThunks.categoryList(envParentId));
    };
  },
};
