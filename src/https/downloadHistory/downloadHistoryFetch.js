import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const historyFetch = async (searchKeyword) => {
  try {
    const queryString = new URLSearchParams(searchKeyword).toString();
    const historyList = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/view/history?${queryString}`,
    );

    return { body: historyList };
  } catch (e) {
    console.log("error=", e);
    console.log("message=", e.message);
    console.log("keys=", Object.keys(e));
    console.log("full=", JSON.stringify(e, null, 2));
    return {
      errors: e.response?.message || e.message || "목록을 불러오지 못했습니다.",
      body: {
        history: [],
        pagination: { currentPage: 1, pageSize: 10, startRow: 0 },
      },
    };
  }
};
