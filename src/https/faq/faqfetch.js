import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const fetchFaqByCategoryId = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: "서비스 중지", list: [], pagination: {} };
  }
};

export const fetchFaqAdminList = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: "서비스 중지", list: [], pagination: {} };
  }
};

export const fetchFaqAdminAllList = async (envId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/faq/all/${envId}`,
    );
  } catch (e) {
    return { error: "서비스 중지", list: [], pagination: {} };
  }
};

export const fetchFindAllList = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/user/list`,
    );
  } catch (e) {
    return { error: "서비스 중지", list: [], pagination: {} };
  }
};

export const fetchRegisterFaq = async (faqId) => {
  try {
    const response = await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/display/${faqId}`,
    );
    if (!response.result) {
      return { error: response.message || "삭제 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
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
    if (!response.result) {
      return { error: response.message || "수정 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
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
    if (!response.result) {
      return { error: response.message || "생성 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchDeleteFaq = async (fqId, envId) => {
  try {
    const response = await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/delete/${fqId}?envId=${envId}`,
    );
    if (!response.result) {
      return { error: response.message || "삭제 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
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
    return { error: "서비스 중지" };
  }
};

export const fetchCategoryList = async (envParentId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/faq/categoryList?envParentId=${envParentId}`,
    );
  } catch (e) {
    return { error: "서비스 중지", list: [] };
  }
};

export const fetchAddCategory = async (category) => {
  try {
    const response = await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/write/category`,
      category,
    );
    if (!response.result) {
      return { error: response.message || "생성 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchDeleteCategory = async (envId, envParentId) => {
  try {
    const response = await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/faq/delete/category/${envId}?envParentId=${envParentId}`,
    );
    if (!response.success) {
      return { error: response.message || "삭제 실패" };
    }
    return response;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};
