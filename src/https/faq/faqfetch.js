import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const fetchFaqByCategoryId = async (envId) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/faq/${envId}`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchFaqAdminList = async (envId) => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/admin/faq/${envId}`,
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
  fetchWrapper.post(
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

export const fetchDeleteFaq = async (fqId) => {
  await fetchWrapper.post(
    `http://192.168.211.23:8080/api/admin/faq/delete/${fqId}`,
  );
};

export const fetchCategoryList = async () => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/faq/categoryList`,
    );
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchQuestionsList = async () => {
  try {
    return await fetchWrapper.get(
      `http://192.168.211.23:8080/api/question/admin/questions`,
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

export const fetchDeleteCategory = async (envId) => {
  return await fetchWrapper.delete(
    `http://192.168.211.23:8080/api/admin/faq/delete/category/${envId}`,
  );
};
