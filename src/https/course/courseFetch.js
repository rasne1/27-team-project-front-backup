import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const courseSearchFetch = async (searchRequestBody) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/course/list`,
      searchRequestBody,
    );
  } catch {
    return {
      message: "강의 목록을 불러오지 못했습니다.",
    };
  }
};

export const courseDetailFetch = async (courseId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/course/${courseId}`,
    );
  } catch {
    return {
      message: "강의 상세 정보를 불러오지 못했습니다.",
    };
  }
};

export const courseUpdateFetch = async (updateRequestBody) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/course/update`,
      updateRequestBody,
    );
  } catch {
    return {
      message: "강의 정보를 수정하지 못했습니다.",
    };
  }
};

export const courseCreateFetch = async (createRequestBody) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/course/create`,
      createRequestBody,
    );
  } catch {
    return {
      message: "강의 정보를 생성하지 못했습니다.",
    };
  }
};
