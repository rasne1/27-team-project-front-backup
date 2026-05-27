import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const fetchFaqByCategoryId = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchFaqAdminList = async (envId, currentPage, pageSize) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/admin/faq/${envId}?currentPage=${currentPage}&pageSize=${pageSize}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchFaqAdminAllList = async (envId) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/admin/faq/all/${envId}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchFindAllList = async () => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/faq/user/list`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchRegisterFaq = async (faqId) => {
  return await fetchWrapper.post(
    `http://192.168.211.23:8080/api/admin/faq/display/${faqId}`,
  );
};

export const fetchUpdateFaq = async (fqId, envId, fqQuestion, fqAnswer) => {
  const token = sessionStorage.getItem("accessToken");

  const formData = new FormData();
  formData.append("fqId", fqId);
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  const faqResponse = await fetch(
    `http://192.168.211.23:8080/api/admin/faq/update/${fqId}`,
    {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: formData,
    },
  );
  return await faqResponse.json();
};

export const fetchAddFaq = async (envId, fqQuestion, fqAnswer) => {
  const token = sessionStorage.getItem("accessToken");
  const formData = new FormData();
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  const faqResponse = await fetch(
    `http://192.168.211.23:8080/api/admin/faq/write`,
    {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: formData,
    },
  );
  return await faqResponse.json();
};

export const fetchDeleteFaq = async (fqId, envId) => {
  try {
    await fetchWrapper.post(
      `http://192.168.211.23:8080/api/admin/faq/delete/${fqId}?envId=${envId}`,
    );
  } catch (e) {
    return { error: "삭제 실패" };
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
      `http://192.168.211.23:8080/api/question/admin/questions?${search.toString()}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchCategoryList = async (envParentId) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/faq/categoryList?envParentId=${envParentId}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchAddCategory = async (category) => {
  try {
    return await fetchWrapper.post(
      `http://192.168.211.23:8080/api/admin/faq/write/category`,
      category,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchDeleteCategory = async (envId, envParentId) => {
  return await fetchWrapper.post(
    `http://192.168.211.23:8080/api/admin/faq/delete/category/${envId}?envParentId=${envParentId}`,
  );
};
