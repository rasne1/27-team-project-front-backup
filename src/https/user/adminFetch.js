import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const adminSearchFetch = async (searchRequestBody) => {
  return await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/admin/view`,
    searchRequestBody,
  );
};
