import { fetchWrapper } from "../../component/login/utils/fetchWrapper";
import { fetchBlob } from "../../utils/excelDownload";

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

export const adminFetchExcelDownload = async (searchKeyword, reason) => {
  const queryString = new URLSearchParams({
    ...searchKeyword,
    reason,
  }).toString();

  const blob = await fetchBlob(
    `http://${window.location.hostname}:8080/api/admin/excel/download?${queryString}`,
  );

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "관리자정보.xlsx";

  document.body.appendChild(a);

  a.click();

  a.remove();

  URL.revokeObjectURL(url);
};
