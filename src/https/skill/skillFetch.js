import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const skillSearchFetch = async (keyword) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/skill/list/${keyword}`,
    );
  } catch {
    return {
      message: "기술 정보를 불러오지 못했습니다.",
    };
  }
};
