import { fetchBlob } from "../../utils/excelDownload";

export const loginHistoryFetchExcelDownload = async (searchKeyword, reason) => {
  const queryString = new URLSearchParams({
    ...searchKeyword,
    reason,
  }).toString();

  const blob = await fetchBlob(
    `http://${window.location.hostname}:8080/api/login-history/excel/download?${queryString}`,
  );

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "로그인이력.xlsx";

  document.body.appendChild(a);

  a.click();

  a.remove();

  URL.revokeObjectURL(url);
};
