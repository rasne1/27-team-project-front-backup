import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const adminSearchFetch = async (searchRequestBody) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/view`,
      searchRequestBody,
    );
  } catch {
    return {
      message: "관리자 목록을 불러오지 못했습니다.",
    };
  }
};
