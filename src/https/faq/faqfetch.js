import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const fetchFaqByCategoryId = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: e.response, list: [], pagination: {} };
  }
};

export const fetchFaqAdminList = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: "서버 장애가 발생했습니다.", list: [], pagination: {} };
  }
};

export const fetchFaqAdminAllList = async (envId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/faq/all/${envId}`,
    );
  } catch (e) {
    return { error: e.response, list: [], pagination: {} };
  }
};

export const fetchFindAllList = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/user/list`,
    );
  } catch (e) {
    return { error: e.response, list: [], pagination: {} };
  }
};

export const fetchRegisterFaq = async (faqId) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/display/${faqId}`,
    );
  } catch (e) {
    return { error: e.response };
  }
};

export const fetchUpdateFaq = async (fqId, envId, fqQuestion, fqAnswer) => {
  const token = sessionStorage.getItem("accessToken");

  const formData = new FormData();
  formData.append("fqId", fqId);
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  try {
    const faqResponse = await fetch(
      `http://${window.location.hostname}:8080/api/admin/faq/update/${fqId}`,
      {
        method: "POST",
        headers: {
          Authorization: token,
        },
        body: formData,
      },
    );
    const response = await faqResponse.json();
    if (response.status !== 200) {
      return { error: response.result };
    }
    return response;
  } catch (e) {
    return { error: "서버 장애가 발생했습니다." };
  }
};

export const fetchAddFaq = async (envId, fqQuestion, fqAnswer) => {
  const token = sessionStorage.getItem("accessToken");
  const formData = new FormData();
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  try {
    const faqResponse = await fetch(
      `http://${window.location.hostname}:8080/api/admin/faq/write`,
      {
        method: "POST",
        headers: {
          Authorization: token,
        },
        body: formData,
      },
    );
    const response = await faqResponse.json();
    if (response.status !== 200) {
      return { error: response.result };
    }
    return response;
  } catch (e) {
    return { error: "서버 장애가 발생했습니다." };
  }
};

export const fetchDeleteFaq = async (fqId, envId) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/delete/${fqId}?envId=${envId}`,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다." };
  }
};

export const fetchDeleteAllFaq = async (envId) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/alldelete/${envId}`,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다." };
  }
};

export const fetchQuestionsList = async (searchOption = {}) => {
  const search = new URLSearchParams();

  if (searchOption.envId) {
    search.append("envId", searchOption.envId);
  }
  if (searchOption.qnaState) {
    search.append("qnaState", searchOption.qnaState);
  }
  if (searchOption.qnaName) {
    search.append("qnaName", searchOption.qnaName);
  }
  if (searchOption.qnaTitle) {
    search.append("qnaTitle", searchOption.qnaTitle);
  }
  if (searchOption.currentPage) {
    search.append("currentPage", searchOption.currentPage);
  }

  if (searchOption.pageSize) {
    search.append("pageSize", searchOption.pageSize);
  }
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/question/admin/questions?${search.toString()}`,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다." };
  }
};

export const fetchCategoryList = async (envParentId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/categoryList?envParentId=${envParentId}`,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다.", list: [] };
  }
};

export const fetchAddCategory = async (category) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/write/category`,
      category,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다." };
  }
};

export const fetchDeleteCategory = async (envId, envParentId) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/delete/category/${envId}?envParentId=${envParentId}`,
    );
  } catch (e) {
    return { error: e.response || "서버 장애가 발생했습니다." };
  }
};
